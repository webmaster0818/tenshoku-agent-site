import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/josei-hatarakiyasui-ranking/" },
  title: "女性が働きやすい会社ランキング｜管理職比率・勤続年数・残業・男性育休・賃金差の5条件を満たす1,001人以上の企業19社【厚労省データベース 2026年12月】",
  description:
    "厚生労働省「女性の活躍推進企業データベース」の公開データ（2026年12月16日版）から、女性管理職比率20%以上、女性の平均勤続10年以上、残業月20時間以内など5条件をすべて満たす企業19社を集計しました。5,001人以上の企業の女性管理職比率トップ20と業種別の中央値も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "女性が働きやすい会社ランキング｜5条件を満たす1,001人以上の企業19社",
    description: "厚生労働省の公開データを当サイトで集計しました。女性管理職比率トップ20と業種別の中央値も掲載しています。",
  },
};

const CHECKED = "2026年12月16日";
const link = "text-teal font-bold hover:underline";

// 厚生労働省「女性の活躍推進企業データベース」オープンデータ（2026年12月16日版・1,001人以上）を当サイトで集計
// mg=女性管理職比率(%) t=女性正社員の平均継続勤務年数(年) ot=月平均残業(時間) ik=男性の育休取得率(%) g=正規雇用の男女の賃金の差異(%) w=データ集計時点
const FIVE = [
  { k: "株式会社JALナビア", p: "東京都", i: "サービス業（他に分類されないもの）", mg: 100.0, t: 16.1, ot: 1.9, ik: 100.0, g: 103.6, w: "2026年4月時点" },
  { k: "ANAテレマート株式会社", p: "東京都", i: "情報通信業", mg: 85.0, t: 12.8, ot: 4.3, ik: 100.0, g: 132.6, w: "2026年4月時点" },
  { k: "サントリーパブリシティサービス株式会社", p: "東京都", i: "サービス業（他に分類されないもの）", mg: 69.0, t: 12.9, ot: 19.0, ik: 100.0, g: 82.4, w: "2025年12月時点" },
  { k: "株式会社パソナ", p: "東京都", i: "サービス業（他に分類されないもの）", mg: 59.6, t: 12.2, ot: 5.5, ik: 89.8, g: 81.2, w: "2026年5月時点" },
  { k: "NHK営業サービス株式会社", p: "東京都", i: "分類不能の産業", mg: 45.6, t: 16.7, ot: 0.4, ik: 100.0, g: 88.9, w: "2026年3月時点" },
  { k: "社会福祉法人 和歌山県福祉事業団", p: "和歌山県", i: "医療、福祉", mg: 42.9, t: 16.0, ot: 2.0, ik: 83.3, g: 86.1, w: "2026年3月時点" },
  { k: "株式会社ニッセン", p: "京都府", i: "卸売業、小売業", mg: 39.2, t: 12.1, ot: 12.1, ik: 100.0, g: 80.1, w: "2026年3月時点" },
  { k: "旭化成アミダス株式会社", p: "東京都", i: "サービス業（他に分類されないもの）", mg: 35.7, t: 12.0, ot: 17.7, ik: 100.0, g: 92.0, w: "2026年3月時点" },
  { k: "株式会社ヤクルトマーケティング東海", p: "愛知県", i: "卸売業、小売業", mg: 33.9, t: 13.8, ot: 5.7, ik: 100.0, g: 80.5, w: "2026年4月時点" },
  { k: "クロスプラス株式会社", p: "愛知県", i: "卸売業、小売業", mg: 33.6, t: 10.9, ot: 5.0, ik: 100.0, g: 86.3, w: "2026年1月時点" },
  { k: "第一法規株式会社", p: "東京都", i: "情報通信業", mg: 29.7, t: 15.0, ot: 15.0, ik: 100.0, g: 82.8, w: "2026年3月時点" },
  { k: "福井県民生活協同組合", p: "福井県", i: "卸売業、小売業", mg: 29.7, t: 11.1, ot: 10.8, ik: 100.0, g: 80.0, w: "2026年3月時点" },
  { k: "株式会社トキハインダストリー", p: "大分県", i: "卸売業、小売業", mg: 28.6, t: 19.6, ot: 6.8, ik: 100.0, g: 80.6, w: "2026年2月時点" },
  { k: "株式会社コックス", p: "東京都", i: "卸売業、小売業", mg: 26.4, t: 17.9, ot: 11.3, ik: 100.0, g: 83.8, w: "2026年2月時点" },
  { k: "株式会社バンダイ", p: "東京都", i: "その他製造業", mg: 25.8, t: 12.2, ot: 4.4, ik: 91.3, g: 80.8, w: "2026年3月時点" },
  { k: "株式会社ヒューマントラスト", p: "東京都", i: "サービス業（他に分類されないもの）", mg: 25.0, t: 10.9, ot: 13.0, ik: 100.0, g: 80.6, w: "2026年10月時点" },
  { k: "株式会社マックスコム", p: "東京都", i: "サービス業（他に分類されないもの）", mg: 24.0, t: 15.0, ot: 19.4, ik: 100.0, g: 88.4, w: "2026年3月時点" },
  { k: "株式会社かんでんCSフォーラム", p: "大阪府", i: "サービス業（他に分類されないもの）", mg: 22.5, t: 14.9, ot: 6.0, ik: 88.9, g: 82.8, w: "2026年3月時点" },
  { k: "中外製薬株式会社", p: "東京都", i: "化学工業", mg: 21.2, t: 12.3, ot: 3.8, ik: 93.4, g: 81.2, w: "2025年12月時点" },
];

// 5,001人以上・単体・女性管理職比率（518社中の上位20社）
const MG = [
  { k: "株式会社東横イン", i: "宿泊業、飲食サービス業", v: 96.8, w: "2026年3月時点" },
  { k: "ライクキッズ株式会社", i: "医療、福祉", v: 82.8, w: "2026年4月時点" },
  { k: "株式会社キャメル珈琲", i: "卸売業、小売業", v: 82.2, w: "2026年1月時点" },
  { k: "株式会社ニチイ学館", i: "サービス業（他に分類されないもの）", v: 79.9, w: "2026年3月時点" },
  { k: "株式会社日本保育サービス", i: "医療、福祉", v: 79.9, w: "2026年6月時点" },
  { k: "株式会社セリオ", i: "サービス業（他に分類されないもの）", v: 71.6, w: "2026年3月時点" },
  { k: "株式会社LAVA International", i: "サービス業（他に分類されないもの）", v: 57.0, w: "2026年3月時点" },
  { k: "株式会社セリア", i: "卸売業、小売業", v: 52.7, w: "2026年3月時点" },
  { k: "株式会社イオンファンタジー", i: "生活関連サービス業、娯楽業", v: 52.2, w: "2026年2月時点" },
  { k: "株式会社ツクイ", i: "医療、福祉", v: 52.0, w: "2026年3月時点" },
  { k: "住友生命保険相互会社", i: "金融業、保険業", v: 51.4, w: "2026年6月時点" },
  { k: "株式会社フォーラムエンジニアリング", i: "サービス業（他に分類されないもの）", v: 50.0, w: "2026年3月時点" },
  { k: "医療法人社団愛友会", i: "医療、福祉", v: 49.3, w: "2026年3月時点" },
  { k: "株式会社ソラスト", i: "サービス業（他に分類されないもの）", v: 49.0, w: "2026年3月時点" },
  { k: "医療法人社団協友会", i: "医療、福祉", v: 47.7, w: "2026年3月時点" },
  { k: "富士産業株式会社", i: "卸売業、小売業", v: 47.4, w: "2026年6月時点" },
  { k: "株式会社ベネッセスタイルケア", i: "医療、福祉", v: 46.7, w: "2026年3月時点" },
  { k: "イオン東北株式会社", i: "卸売業、小売業", v: 46.7, w: "2026年4月時点" },
  { k: "株式会社やさしい手", i: "医療、福祉", v: 46.4, w: "2026年8月時点" },
  { k: "新潟県厚生農業協同組合連合会", i: "医療、福祉", v: 46.0, w: "2026年4月時点" },
];

// 業種別の中央値（1,001人以上・単体・40社以上の業種）n=対象企業数（指標ごとに公表企業数は異なる）
const IND = [
  { k: "医療、福祉", n: 285, mg: 44.4, t: 8.0, ot: 6.3, ik: 71.4, g: 80.4 },
  { k: "教育、学習支援業", n: 88, mg: 23.4, t: 11.7, ot: 10.1, ik: 42.0, g: 78.5 },
  { k: "金融業、保険業", n: 183, mg: 18.1, t: 14.4, ot: 11.0, ik: 100.0, g: 64.8 },
  { k: "生活関連サービス業、娯楽業", n: 48, mg: 13.3, t: 8.8, ot: 14.0, ik: 74.8, g: 76.0 },
  { k: "複合サービス事業", n: 44, mg: 12.7, t: 14.2, ot: 11.0, ik: 50.0, g: 79.1 },
  { k: "宿泊業、飲食サービス業", n: 220, mg: 12.5, t: 6.7, ot: 19.0, ik: 60.0, g: 77.8 },
  { k: "サービス業（他に分類されないもの）", n: 590, mg: 12.2, t: 8.9, ot: 12.8, ik: 66.7, g: 78.9 },
  { k: "情報通信業", n: 226, mg: 10.9, t: 10.6, ot: 15.6, ik: 83.3, g: 79.0 },
  { k: "学術研究、専門・技術サービス業", n: 65, mg: 10.4, t: 9.7, ot: 13.3, ik: 82.0, g: 76.8 },
  { k: "化学工業", n: 104, mg: 10.1, t: 12.9, ot: 12.9, ik: 86.0, g: 76.8 },
  { k: "食料品、飲料・たばこ・飼料製造業", n: 112, mg: 9.8, t: 12.0, ot: 16.2, ik: 84.3, g: 75.3 },
  { k: "不動産業、物品賃貸業", n: 68, mg: 9.7, t: 9.1, ot: 13.3, ik: 89.3, g: 69.1 },
  { k: "卸売業、小売業", n: 685, mg: 9.4, t: 11.6, ot: 13.0, ik: 68.0, g: 75.3 },
  { k: "その他製造業", n: 249, mg: 4.8, t: 13.6, ot: 15.3, ik: 76.0, g: 74.3 },
  { k: "電子部品・デバイス・電子回路・電気機械器具・情報通信機械器具製造業", n: 141, mg: 4.6, t: 15.4, ot: 14.9, ik: 80.0, g: 75.3 },
  { k: "運輸業、郵便業", n: 221, mg: 4.3, t: 9.3, ot: 21.2, ik: 63.8, g: 77.0 },
  { k: "はん用機械器具・生産用機械器具・業務用機械器具製造業", n: 41, mg: 4.2, t: 14.0, ot: 17.1, ik: 81.4, g: 77.9 },
  { k: "鉄鋼業、非鉄金属・金属製品製造業", n: 52, mg: 3.4, t: 13.8, ot: 15.5, ik: 73.3, g: 74.1 },
  { k: "建設業", n: 151, mg: 2.9, t: 11.9, ot: 19.9, ik: 72.1, g: 69.0 },
  { k: "輸送用機械器具製造業", n: 123, mg: 2.6, t: 13.7, ot: 20.9, ik: 74.1, g: 74.0 },
];

const faq = [
  {
    q: "女性が働きやすい会社はどうやって調べればよいですか？",
    a: "厚生労働省の「女性の活躍推進企業データベース」で、企業ごとの女性管理職比率、男女の平均継続勤務年数、残業時間、育児休業取得率、男女の賃金の差異を無料で確認できます。1つの指標だけでなく、勤続年数と残業時間を合わせて見ると、働き続けやすさを判断しやすくなります。",
  },
  {
    q: "女性管理職比率はどのくらいあれば高いといえますか？",
    a: "1,001人以上の企業で公表している3,546社の中央値は9.2%でした（2026年12月16日版を当サイトで集計）。業種による差が大きく、医療、福祉は44.4%、金融業、保険業は18.1%、建設業は2.9%です。応募先と同じ業種の中央値と比べることをおすすめします。",
  },
  {
    q: "女性管理職比率が最も高い大企業はどこですか？",
    a: "5,001人以上の企業では、株式会社東横インの96.8%が最も高く、ライクキッズ株式会社82.8%、株式会社キャメル珈琲82.2%が続きます。女性の従業員が多い宿泊・保育・小売・介護の企業が上位に多く入っています。",
  },
  {
    q: "男女の賃金の差異が100%を超えるのはどういう意味ですか？",
    a: "男性の平均年間賃金を100としたときの女性の割合なので、100%を超えると女性の平均のほうが高いことを表します。職種や勤続年数、管理職の割合の違いを含めた平均の比較で、同じ仕事の賃金を比べたものではありません。",
  },
  {
    q: "男性の育休取得率も見たほうがよいですか？",
    a: "育児を女性だけが担う前提になっていない職場かどうかの参考になります。1,001人以上の企業の中央値は75.0%で、金融業、保険業は100.0%、教育、学習支援業は42.0%でした。取得率に日数は反映されないため、取得日数は面接や採用担当者への質問で確認する必要があります。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "厚生労働省「女性の活躍推進企業データベース」オープンデータ（企業規模別・2026年12月16日版を加工して作成）", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/opendata/" },
  { label: "厚生労働省「女性の活躍推進企業データベース」企業情報の検索", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/" },
];
const th = "p-3 text-right whitespace-nowrap";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "女性が働きやすい会社ランキング" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            女性が働きやすい会社ランキング｜5条件をすべて満たす1,001人以上の企業19社【厚労省データベースを集計】
          </h1>
          <p className="text-text-secondary leading-relaxed">
            厚生労働省「女性の活躍推進企業データベース」の公開データを集計したところ、5つの指標をすべて公表している1,001人以上の企業1,095社のうち、下の5条件をすべて満たしたのは<strong>19社</strong>でした。
            女性管理職比率の順に、<strong>株式会社JALナビア（100.0%）</strong>、<strong>ANAテレマート株式会社（85.0%）</strong>、<strong>サントリーパブリシティサービス株式会社（69.0%）</strong>が上位です。
          </p>
          <ul className="list-disc pl-6 mt-4 text-sm space-y-1">
            <li>管理職に占める女性の割合が20%以上</li>
            <li>女性正社員の平均継続勤務年数が10年以上</li>
            <li>月平均の残業時間が20時間以内</li>
            <li>男性の育児休業取得率が80%以上</li>
            <li>正規雇用の男女の賃金の差異が80%以上（男性を100とした女性の賃金）</li>
          </ul>
          <p className="text-xs text-text-muted mt-3">
            「働きやすさ」を直接示す公的な指標はないため、条件は当サイトで設定しました。数値は各企業が自ら公表したもので、{CHECKED}版のデータです。
          </p>
        </div>

        <h2>5条件をすべて満たす企業19社</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">企業（本社・業種）</th>
                <th className={th}>女性管理職</th>
                <th className={th}>女性の勤続</th>
                <th className={th}>残業（月）</th>
                <th className={th}>男性育休</th>
                <th className={`${th} rounded-tr-lg`}>賃金の差異</th>
              </tr>
            </thead>
            <tbody>
              {FIVE.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3"><span className="font-bold text-navy">{x.k}</span><br /><span className="text-xs text-text-muted">{x.p}・{x.i}・{x.w}</span></td>
                  <td className={th}>{x.mg.toFixed(1)}%</td>
                  <td className={th}>{x.t.toFixed(1)}年</td>
                  <td className={th}>{x.ot.toFixed(1)}時間</td>
                  <td className={th}>{x.ik.toFixed(1)}%</td>
                  <td className={th}>{x.g.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※女性管理職比率の高い順です。対象は、企業規模1,001人以上、データの対象が単体、データ集計時点が2025年以降の3,829社のうち、5指標をすべて公表している1,095社です。勤続年数と育休は、正社員（総合職・社員などを含む）の区分のうち最初に公表されている値を使い、勤続年数を管理職だけの区分で公表している1社は除きました。残業の対象範囲は企業によって異なります。</p>
        <p className="mb-10">
          19社のうち5,001人以上の企業は中外製薬株式会社だけで、ほかの18社は1,001〜5,000人の規模です。コールセンターや人材サービスなどのサービス業と、小売業が多く入っています。
          5条件のうち満たす企業が最も少なかったのは女性管理職比率20%以上（1,095社中206社）で、次が賃金の差異80%以上（288社）でした。残業20時間以内は836社、女性の勤続10年以上は760社が満たしています。
          条件を満たしていない企業や、指標の一部を公表していない企業が働きにくいという意味ではありません。
        </p>

        <h2>女性管理職比率ランキング トップ20（5,001人以上の企業）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">順位</th>
                <th className="p-3 text-left">企業</th>
                <th className="p-3 text-left">業種</th>
                <th className={`${th} rounded-tr-lg`}>女性管理職比率</th>
              </tr>
            </thead>
            <tbody>
              {MG.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{MG.filter((y) => y.v > x.v).length + 1}</td>
                  <td className="p-3 font-bold text-navy">{x.k}</td>
                  <td className="p-3">{x.i}</td>
                  <td className={th}>{x.v.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※5,001人以上・単体・2025年以降のデータで、女性管理職比率を公表している518社の上位20社です。同じ値は同順位としています。管理職の範囲は企業によって異なります。業種はデータベースの登録区分です。</p>
        <p className="mb-10">
          上位は保育・介護・医療のほか、宿泊の東横イン、小売のキャメル珈琲やセリア、保険の住友生命保険です。女性の従業員が多い業種では管理職比率も高くなりやすいため、次の業種別の中央値と合わせて確認すると、業種の中での位置が分かります。
        </p>

        <h2>業種別の中央値（1,001人以上の企業）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">業種</th>
                <th className={th}>女性管理職</th>
                <th className={th}>女性の勤続</th>
                <th className={th}>残業（月）</th>
                <th className={th}>男性育休</th>
                <th className={`${th} rounded-tr-lg`}>賃金の差異</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 bg-warm-gray font-bold">
                <td className="p-3">全業種（3,829社）</td>
                <td className={th}>9.2%</td><td className={th}>11.4年</td><td className={th}>14.1時間</td><td className={th}>75.0%</td><td className={th}>76.1%</td>
              </tr>
              {IND.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}（{x.n}社）</td>
                  <td className={th}>{x.mg.toFixed(1)}%</td>
                  <td className={th}>{x.t.toFixed(1)}年</td>
                  <td className={th}>{x.ot.toFixed(1)}時間</td>
                  <td className={th}>{x.ik.toFixed(1)}%</td>
                  <td className={th}>{x.g.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※単体・2025年以降のデータがある企業が40社以上の業種だけを、女性管理職比率の順に掲載しています。かっこ内は対象企業数で、中央値は指標ごとに公表している企業だけで計算しているため、実際の集計社数はこれより少なくなります。</p>
        <p className="mb-10">
          指標によって順位は入れ替わります。金融業、保険業は女性の勤続年数が14.4年、男性の育休取得率が100.0%と高い一方、賃金の差異は64.8%で表の中では最も大きな差があります。
          医療、福祉は女性管理職比率が44.4%で最も高く、残業も6.3時間と短い一方、女性の勤続年数は8.0年です。管理職として働きたいのか、長く勤めたいのか、残業を減らしたいのかで、向いている業種は変わります。
        </p>

        <h2>応募先を調べるときの確認点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li>データベースで企業名を検索し、「データ集計時点」が新しいかを確認します。</li>
          <li>勤続年数は、女性だけでなく男性の値も確認します。1,001人以上の企業の中央値は男性15.4年、女性11.4年です。差が小さい企業ほど、女性も同じように働き続けていると考えられます。</li>
          <li>残業時間は、自分が応募する雇用区分の値かどうかを確認します。全社平均と職種ごとの実態は異なることがあります。</li>
          <li>時短勤務や在宅勤務は、制度の有無に加えて、配属予定の部署での利用状況を面接で質問することをおすすめします。</li>
        </ul>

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
          <li><Link href="/type/women/" className={link}>女性におすすめの転職エージェント</Link></li>
          <li><Link href="/review/realme-career/" className={link}>リアルミーキャリアの口コミ・評判（時短正社員の転職）</Link></li>
          <li><Link href="/knowledge/30dai-josei-tenshoku/" className={link}>30代女性の転職</Link></li>
          <li><Link href="/knowledge/kinzoku-nensu-ranking/" className={link}>平均勤続年数ランキング</Link></li>
          <li><Link href="/knowledge/nitori-white/" className={link}>ニトリの残業時間・休日（ホワイト企業かを数値で確認）</Link></li>
          <li><Link href="/knowledge/nenshu-500man-josei/" className={link}>年収500万円の女性の割合</Link></li>
          <li><Link href="/knowledge/ninkatsu-tenshoku/" className={link}>妊活中の転職</Link></li>
          <li><Link href="/knowledge/nenshu-ageru-houhou/" className={link}>年収を上げる方法</Link></li>
          <li><Link href="/knowledge/yuryo-kigyo-list/" className="text-teal font-bold hover:underline">優良企業リスト（国の上位認定を両方持つ56社）</Link></li>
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
