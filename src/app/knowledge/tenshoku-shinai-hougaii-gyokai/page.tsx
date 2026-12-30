import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tenshoku-shinai-hougaii-gyokai/" },
  title: "転職しないほうがいい業界は？転職後に賃金が減った人の割合を15業界で比較｜教育・学習支援業は減少35.3%が増加を上回る【令和7年 雇用動向調査】",
  description:
    "転職しないほうがいい業界を、転職先の業界ごとに「前職より賃金が増えた人・減った人の割合」と離職率で比較しました。令和7年の雇用動向調査では、電気・ガス・熱供給・水道業、複合サービス事業、教育・学習支援業で、賃金が減った人の割合が増えた人を上回っています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "転職しないほうがいい業界は？転職後の賃金の増減と離職率を15業界で比較",
    description: "令和7年 雇用動向調査の第13-1表から、転職先の業界別に賃金が増えた人・減った人の割合を集計しました。",
  },
};

const CHECKED = "2026年12月30日";
const link = "text-teal font-bold hover:underline";

// [業界, 増加%, 減少%, 1割以上減少%, 増加−減少(pt), 一般・無期同士の増加%, 同 減少%, 同 増加−減少(pt), 一般労働者の離職率%, 転職入職者数(千人)]
const rows: [string, number, number, number, number, number, number, number, number, number][] = [
  ["電気・ガス・熱供給・水道業", 20.8, 34.0, 29.6, -13.2, 18.1, 21.3, -3.2, 8.0, 15.9],
  ["複合サービス事業", 34.8, 41.7, 32.6, -6.9, 30.8, 26.9, 3.9, 7.7, 13.2],
  ["教育，学習支援業", 34.4, 35.3, 29.6, -0.9, 34.8, 28.2, 6.6, 9.8, 297.7],
  ["不動産業，物品賃貸業", 34.0, 32.3, 21.4, 1.7, 34.6, 34.8, -0.2, 10.5, 92.6],
  ["医療，福祉", 36.7, 34.3, 24.3, 2.4, 40.1, 27.8, 12.3, 13.6, 771.5],
  ["生活関連サービス業，娯楽業", 38.3, 30.3, 22.5, 8.0, 28.0, 37.3, -9.3, 16.1, 177.0],
  ["学術研究，専門・技術サービス業", 39.7, 30.7, 23.2, 9.0, 39.4, 25.6, 13.8, 10.0, 139.9],
  ["サービス業（他に分類されないもの）", 41.7, 31.6, 23.0, 10.1, 42.4, 36.5, 5.9, 20.3, 756.7],
  ["宿泊業，飲食サービス業", 41.4, 31.2, 19.5, 10.2, 53.7, 25.7, 28.0, 21.5, 545.7],
  ["製造業", 41.4, 30.9, 22.9, 10.5, 42.5, 30.6, 11.9, 9.2, 451.3],
  ["卸売業，小売業", 41.1, 29.3, 16.5, 11.8, 44.0, 28.3, 15.7, 8.5, 645.9],
  ["金融業，保険業", 47.0, 34.4, 29.3, 12.6, 44.2, 30.6, 13.6, 6.3, 60.4],
  ["運輸業，郵便業", 49.6, 28.4, 21.3, 21.2, 57.1, 21.3, 35.8, 8.1, 174.8],
  ["情報通信業", 52.8, 24.8, 18.9, 28.0, 56.6, 20.5, 36.1, 10.0, 162.5],
  ["建設業", 49.9, 19.8, 15.3, 30.1, 53.5, 25.3, 28.2, 7.9, 169.8],
];

const faqData = [
  {
    q: "転職しないほうがいい業界はどこですか？",
    a: "すべての人に当てはまる「転職しないほうがいい業界」を示す公的な基準はありません。令和7年の雇用動向調査で、転職先の業界ごとに前職より賃金が増えた人と減った人の割合を比べると、電気・ガス・熱供給・水道業（増加20.8%・減少34.0%）、複合サービス事業（34.8%・41.7%）、教育・学習支援業（34.4%・35.3%）の3業界で、減った人の割合が増えた人を上回りました（当サイト集計）。",
  },
  {
    q: "転職で賃金が上がりやすい業界はどこですか？",
    a: "同じ集計で、賃金が増えた人の割合から減った人の割合を引いた差が大きいのは、建設業（30.1ポイント）、情報通信業（28.0ポイント）、運輸業・郵便業（21.2ポイント）です。全産業の平均は9.8ポイントです。",
  },
  {
    q: "離職率が高い業界はどこですか？",
    a: "令和7年の一般労働者の離職率は、宿泊業・飲食サービス業が21.5%で最も高く、サービス業（他に分類されないもの）20.3%、生活関連サービス業・娯楽業16.1%が続きます。最も低いのは金融業・保険業の6.3%です。",
  },
  {
    q: "この数字は前職と同じ業界に転職した人だけですか？",
    a: "いいえ。表の業界は転職先（現職）の業界で、前職の業界は問いません。入職前1年以内に雇用されて働いていた人のうち、調査時点で在籍していた人を対象にした集計です。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "厚生労働省 令和7年雇用動向調査結果の概況（表4-2 産業、就業形態別入職率・離職率・入職超過率／表6 転職入職者の賃金変動状況別割合）", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/gaikyou.pdf" },
  { label: "e-Stat 雇用動向調査 令和7年 年計 第13-1表 産業（中分類）、企業規模、性、年齢階級、就業形態・雇用形態・前従業上の地位、賃金変動区分別入職者数", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040489953" },
];

const pt = (n: number) => (n > 0 ? `+${n.toFixed(1)}` : n.toFixed(1));

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "転職しないほうがいい業界" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            転職しないほうがいい業界は？転職後に賃金が減った人の割合と離職率を15業界で比較
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "3業界", l: "賃金が減った人が増えた人を上回った業界" },
              { v: "35.3%", l: "教育・学習支援業で賃金が減った人" },
              { v: "+30.1pt", l: "建設業の「増加−減少」（最大）" },
              { v: "21.5%", l: "宿泊・飲食サービス業の離職率（最高）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            「転職しないほうがいい業界」を決める公的な基準はありません。当サイトでは、厚生労働省の令和7年 雇用動向調査から、<strong>転職先の業界ごとに前職より賃金が増えた人・減った人の割合</strong>を集計しました。賃金が減った人が増えた人を上回ったのは、<strong>電気・ガス・熱供給・水道業、複合サービス事業、教育・学習支援業の3業界</strong>です。反対に、建設業・情報通信業・運輸業では賃金が増えた人が約5割を占めています。
          </p>
          <p className="text-xs text-text-muted mt-3">e-Stat の第13-1表（令和7年 年計）の人数から当サイトで割合を計算し、{CHECKED}に確認しました。離職率は厚生労働省の概況の表4-2の値です。</p>
        </div>

        <h2>転職先の業界別：前職より賃金が増えた人・減った人の割合</h2>
        <p className="mb-4">
          「増加−減少」がマイナスの業界ほど、その業界に転職して賃金が下がった人が多いことを示します。全産業の平均は、増加40.8%・減少31.0%で、差は9.8ポイントです。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[640px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg min-w-[170px]">転職先の業界</th>
                <th className="p-3 text-right whitespace-nowrap">増加</th>
                <th className="p-3 text-right whitespace-nowrap">減少</th>
                <th className="p-3 text-right whitespace-nowrap">うち1割以上減少</th>
                <th className="p-3 text-right whitespace-nowrap">増加−減少</th>
                <th className="p-3 text-right rounded-tr-lg whitespace-nowrap">一般労働者の離職率</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r[0]} className={`border-b border-gray-100${r[4] < 0 ? " bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3">{r[0]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[1].toFixed(1)}%</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[2].toFixed(1)}%</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[3].toFixed(1)}%</td>
                  <td className="p-3 text-right whitespace-nowrap">{pt(r[4])}pt</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[8].toFixed(1)}%</td>
                </tr>
              ))}
              <tr className="border-b border-gray-100"><td className="p-3">産業計</td><td className="p-3 text-right whitespace-nowrap">40.8%</td><td className="p-3 text-right whitespace-nowrap">31.0%</td><td className="p-3 text-right whitespace-nowrap">21.9%</td><td className="p-3 text-right whitespace-nowrap">+9.8pt</td><td className="p-3 text-right whitespace-nowrap">11.4%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※雇用動向調査 令和7年 第13-1表の「入職者数（就業経験有り（入職前1年以内）で調査時在籍者で前職雇用者）」から当サイトで計算しました。分母は賃金変動が不詳の人を含む計です。「増加−減少」は表示している割合の差です。鉱業・採石業・砂利採取業は人数が少ない（約1千人）ため省いています。電気・ガス・熱供給・水道業（約1.6万人）と複合サービス事業（約1.3万人）も人数が少なく、年によって値が大きく動く可能性があります。</p>
        <p className="mb-10">
          教育・学習支援業は転職入職者が約29.8万人と多く、そのうち1割以上賃金が減った人が29.6%います。医療・福祉（約77.2万人）と不動産業・物品賃貸業も、増加と減少の差が2ポイント前後にとどまっています。
        </p>

        <h2>正社員同士の転職に絞った場合</h2>
        <p className="mb-4">
          上の表には、正社員からパートタイムへ移った人なども含まれます。前職・現職とも「一般労働者で雇用期間の定めなし」の人に絞ると、結果が変わる業界があります。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[520px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg min-w-[170px]">転職先の業界</th>
                <th className="p-3 text-right whitespace-nowrap">増加</th>
                <th className="p-3 text-right whitespace-nowrap">減少</th>
                <th className="p-3 text-right rounded-tr-lg whitespace-nowrap">増加−減少</th>
              </tr>
            </thead>
            <tbody>
              {[...rows].sort((a, b) => a[7] - b[7]).map((r) => (
                <tr key={r[0]} className={`border-b border-gray-100${r[7] < 0 ? " bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3">{r[0]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[5].toFixed(1)}%</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[6].toFixed(1)}%</td>
                  <td className="p-3 text-right whitespace-nowrap">{pt(r[7])}pt</td>
                </tr>
              ))}
              <tr className="border-b border-gray-100"><td className="p-3">産業計</td><td className="p-3 text-right whitespace-nowrap">44.5%</td><td className="p-3 text-right whitespace-nowrap">29.0%</td><td className="p-3 text-right whitespace-nowrap">+15.5pt</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※同じ第13-1表の「（前職）一般・期間定めなし,（現職）一般・期間定めなし」の欄から当サイトで計算しました。</p>
        <p className="mb-10">
          正社員同士の転職では、<strong>生活関連サービス業・娯楽業</strong>（増加28.0%・減少37.3%）、電気・ガス・熱供給・水道業、不動産業・物品賃貸業で、減った人が増えた人を上回りました。一方、宿泊業・飲食サービス業は正社員同士に絞ると差が+28.0ポイントになり、全体の+10.2ポイントより大きくなります。全体の数字だけでなく、自分と同じ雇用形態の欄で確かめることが大切です。
        </p>

        <h2>離職率の高い業界</h2>
        <p className="mb-4">
          一般労働者の離職率（令和7年）は、宿泊業・飲食サービス業が21.5%、サービス業（他に分類されないもの）が20.3%、生活関連サービス業・娯楽業が16.1%で、産業計の11.4%を上回ります。最も低いのは金融業・保険業の6.3%です。
        </p>
        <p className="mb-10">
          ただし、離職率が高い業界は入職率も高く、宿泊業・飲食サービス業の一般労働者の入職率は24.4%です。人の出入りが多いことは、未経験でも採用されやすいことの裏返しでもあります。業界ごとの転職者の受け入れの状況は<Link href="/knowledge/tenshoku-kaisu-gyokai/" className={link}>転職回数を気にしない業界</Link>で比べています。
        </p>

        <h2>業界を選ぶ前に確かめたいこと</h2>
        <ul className="mb-10">
          <li><strong>業界の平均ではなく求人票の金額で比べる</strong>：同じ業界でも、企業規模や職種で賃金は大きく変わります。業界ごとの年収の水準は<Link href="/knowledge/gyokai-nenshu-ranking/" className={link}>年収が高い業界ランキング</Link>で確認できます。</li>
          <li><strong>雇用形態を確かめる</strong>：上の2つの表のとおり、正社員同士の転職かどうかで、賃金の増減の傾向が変わります。</li>
          <li><strong>年齢による違いも見る</strong>：産業計では、50歳以上で賃金が減った人が増えた人を上回ります（令和7年 概況 表6）。年齢別の傾向は<Link href="/knowledge/tenshoku-nenshu-agaru/" className={link}>転職で年収は上がるのか</Link>にまとめています。</li>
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
          <li><Link href="/knowledge/taxi-mensetsu-ochiru/" className={link}>タクシーの面接に落ちる理由</Link></li>
          <li><Link href="/knowledge/tenshoku-nenshu-agaru/" className={link}>転職で年収は上がるのか</Link></li>
          <li><Link href="/knowledge/gyokai-nenshu-ranking/" className={link}>年収が高い業界ランキング</Link></li>
          <li><Link href="/knowledge/tenshoku-kaisu-gyokai/" className={link}>転職回数を気にしない業界</Link></li>
          <li><Link href="/knowledge/black-kigyo-tokucho/" className={link}>ブラック企業の特徴</Link></li>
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
