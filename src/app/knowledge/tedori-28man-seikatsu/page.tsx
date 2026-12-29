import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tedori-28man-seikatsu/" },
  title: "手取り28万円の生活はできる？単身は月約10万円が残り、2人世帯は平均より約3.7万円不足【家計調査2025年】",
  description:
    "手取り28万円の生活を、家計調査2025年の単身・2人・3人・4人世帯の平均支出と比べました。単身は月約10万円が残り、2人世帯は約3.7万円の不足です。家賃を払う場合の残りと必要な額面も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "手取り28万円の生活はできる？世帯人数別に残る金額を試算",
    description: "単身・2人・3人・4人世帯の平均支出と、手取り28万円を比べて残りを計算しています。",
  },
};

const CHECKED = "2026年12月30日";
const link = "text-teal font-bold hover:underline";

const faqData = [
  {
    q: "手取り28万円で一人暮らしはできますか？",
    a: "できます。家計調査2025年の34歳以下の単身勤労者の消費支出は月179,225円で、手取り28万円から引くと100,775円が残ります。東京都区部の1人世帯の平均家賃78,548円を払い、住居以外を平均どおりに支出した場合でも、残りは月56,716円です（当サイト計算）。",
  },
  {
    q: "手取り28万円で夫婦2人の生活はできますか？",
    a: "2人の勤労者世帯の平均支出は月317,202円で、手取り28万円では37,202円足りません。支出を平均より抑えるか、配偶者の収入を加える必要があります。平均は共働きの世帯や持ち家の世帯を含む値です。",
  },
  {
    q: "手取り28万円で子どもがいる生活は厳しいですか？",
    a: "平均的な支出と比べると、3人世帯で月61,655円、4人世帯で月92,589円の不足です。平均の可処分所得は3人世帯524,448円、4人世帯600,640円で、2人近くが働いている世帯の値です。児童手当や賞与を含めた年間の収支で確認する必要があります。",
  },
  {
    q: "手取り28万円の額面と年収はいくらですか？",
    a: "賞与なし・40歳未満・独身・東京都の協会けんぽの前提で、額面は月355,000円、年収は426万円です。40歳以上では月358,000円、年収429.6万円が目安です（令和8年の税制・当サイト試算）。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "e-Stat 家計調査（家計収支編）2025年 二人以上の世帯 第3-1表 世帯人員別1世帯当たり1か月間の収入と支出", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040409532" },
  { label: "e-Stat 家計調査（家計収支編）2025年 単身世帯 第2表 年齢階級別1世帯当たり1か月間の収入と支出", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040424656&fileKind=4" },
  { label: "e-Stat 令和5年住宅・土地統計調査 第123-1表", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040210064&fileKind=0" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "手取り28万円の生活" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            手取り28万円の生活はできる？単身・2人・3人・4人世帯の平均支出と比較
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "＋100,775円", l: "単身（34歳以下）の平均支出を引いた残り" },
              { v: "−37,202円", l: "2人世帯の平均支出との差" },
              { v: "−92,589円", l: "4人世帯の平均支出との差" },
              { v: "355,000円", l: "手取り28万円に必要な額面月給（賞与なし）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            手取り28万円は、<strong>一人暮らしなら平均的な支出をしても月約10万円が残る水準</strong>です。総務省「家計調査 2025年」の34歳以下の単身勤労者の支出は月179,225円です。一方、2人世帯の平均支出は317,202円で約3.7万円、4人世帯では約9.3万円の不足になり、<strong>家族の生活費を1人の収入だけでまかなうには支出の調整が必要</strong>です。
          </p>
          <p className="text-xs text-text-muted mt-3">家計調査と住宅・土地統計調査の値は、いずれも{CHECKED}にe-Statで確認しました。差額と手取りの試算は当サイトの計算です。</p>
        </div>

        <h2>世帯人数別：手取り28万円から平均の支出を引いた残り</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[460px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">世帯</th>
                <th className="p-3 text-right">消費支出（月平均）</th>
                <th className="p-3 text-right">手取り28万円との差</th>
                <th className="p-3 text-right rounded-tr-lg">平均の可処分所得</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">単身（34歳以下）</td><td className="p-3 text-right whitespace-nowrap">179,225円</td><td className="p-3 text-right whitespace-nowrap">＋100,775円</td><td className="p-3 text-right whitespace-nowrap">311,571円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">単身（全体）</td><td className="p-3 text-right whitespace-nowrap">191,523円</td><td className="p-3 text-right whitespace-nowrap">＋88,477円</td><td className="p-3 text-right whitespace-nowrap">314,148円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">2人世帯</td><td className="p-3 text-right whitespace-nowrap">317,202円</td><td className="p-3 text-right whitespace-nowrap">−37,202円</td><td className="p-3 text-right whitespace-nowrap">455,913円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">3人世帯</td><td className="p-3 text-right whitespace-nowrap">341,655円</td><td className="p-3 text-right whitespace-nowrap">−61,655円</td><td className="p-3 text-right whitespace-nowrap">524,448円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">4人世帯</td><td className="p-3 text-right whitespace-nowrap">372,589円</td><td className="p-3 text-right whitespace-nowrap">−92,589円</td><td className="p-3 text-right whitespace-nowrap">600,640円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※総務省「家計調査（家計収支編）2025年」の勤労者世帯。単身は単身世帯の第2表、2人以上は第3-1表です（{CHECKED}確認）。差は当サイトの計算です。</p>
        <p className="mb-10">
          2人以上の世帯の平均は、共働きの収入を含んでいます。働いている人の数は2人世帯で1.55人、4人世帯で1.99人です。<strong>手取り28万円の1人の収入だけで平均的な支出をまかなうのは、2人世帯でも難しい</strong>ことが分かります。配偶者の収入や児童手当などを加えた世帯全体の手取りで考える必要があります。
        </p>
        <h2>費目別の平均支出：単身・2人・3人・4人世帯</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[560px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">費目</th>
                <th className="p-3 text-right">単身（34歳以下）</th>
                <th className="p-3 text-right">2人</th>
                <th className="p-3 text-right">3人</th>
                <th className="p-3 text-right rounded-tr-lg">4人</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">食料</td><td className="p-3 text-right whitespace-nowrap">41,938円</td><td className="p-3 text-right whitespace-nowrap">81,537円</td><td className="p-3 text-right whitespace-nowrap">90,789円</td><td className="p-3 text-right whitespace-nowrap">103,320円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">住居</td><td className="p-3 text-right whitespace-nowrap">34,489円</td><td className="p-3 text-right whitespace-nowrap">24,427円</td><td className="p-3 text-right whitespace-nowrap">20,334円</td><td className="p-3 text-right whitespace-nowrap">18,044円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">光熱・水道</td><td className="p-3 text-right whitespace-nowrap">8,147円</td><td className="p-3 text-right whitespace-nowrap">21,715円</td><td className="p-3 text-right whitespace-nowrap">24,484円</td><td className="p-3 text-right whitespace-nowrap">25,270円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">家具・家事用品</td><td className="p-3 text-right whitespace-nowrap">5,806円</td><td className="p-3 text-right whitespace-nowrap">12,307円</td><td className="p-3 text-right whitespace-nowrap">13,997円</td><td className="p-3 text-right whitespace-nowrap">14,729円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">被服・履物</td><td className="p-3 text-right whitespace-nowrap">6,360円</td><td className="p-3 text-right whitespace-nowrap">9,220円</td><td className="p-3 text-right whitespace-nowrap">11,563円</td><td className="p-3 text-right whitespace-nowrap">14,306円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">保健医療</td><td className="p-3 text-right whitespace-nowrap">6,956円</td><td className="p-3 text-right whitespace-nowrap">14,866円</td><td className="p-3 text-right whitespace-nowrap">15,070円</td><td className="p-3 text-right whitespace-nowrap">14,304円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">交通・通信</td><td className="p-3 text-right whitespace-nowrap">21,172円</td><td className="p-3 text-right whitespace-nowrap">56,324円</td><td className="p-3 text-right whitespace-nowrap">58,049円</td><td className="p-3 text-right whitespace-nowrap">57,271円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">教育</td><td className="p-3 text-right whitespace-nowrap">162円</td><td className="p-3 text-right whitespace-nowrap">995円</td><td className="p-3 text-right whitespace-nowrap">13,995円</td><td className="p-3 text-right whitespace-nowrap">34,929円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">教養娯楽</td><td className="p-3 text-right whitespace-nowrap">24,659円</td><td className="p-3 text-right whitespace-nowrap">32,128円</td><td className="p-3 text-right whitespace-nowrap">31,481円</td><td className="p-3 text-right whitespace-nowrap">37,823円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">その他</td><td className="p-3 text-right whitespace-nowrap">29,535円</td><td className="p-3 text-right whitespace-nowrap">63,682円</td><td className="p-3 text-right whitespace-nowrap">61,893円</td><td className="p-3 text-right whitespace-nowrap">52,594円</td></tr>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">消費支出の合計</td><td className="p-3 text-right whitespace-nowrap">179,225円</td><td className="p-3 text-right whitespace-nowrap">317,202円</td><td className="p-3 text-right whitespace-nowrap">341,655円</td><td className="p-3 text-right whitespace-nowrap">372,589円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※出典は上の表と同じです。四捨五入のため、費目の合計と消費支出が1円程度ずれる場合があります。</p>
        <p className="mb-10">
          2人世帯で単身より大きく増えるのは、食料（約4.0万円増）と交通・通信（約3.5万円増）、その他の支出（約3.4万円増）です。4人世帯では教育費が34,929円となり、2人世帯との差の約6割を占めます。世帯主の平均年齢は2人世帯57.3歳、4人世帯46.2歳で、年代の違いも支出に影響しています。
        </p>
        <h2>家賃を払う場合は、住居費の平均では足りない</h2>
        <p className="mb-4">
          家計調査の住居費の平均が低いのは、2人以上の勤労者世帯の82.2%が持ち家で、家賃を払っている世帯が16.5%にとどまるためです。賃貸に住む場合は、家賃を別に見積もります。次の表は、住居以外の支出を平均どおりとし、借家の平均家賃を加えて計算した結果です。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[680px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">世帯</th>
                <th className="p-3 text-right">住居以外の平均支出</th>
                <th className="p-3 text-right">平均家賃（全国）</th>
                <th className="p-3 text-right">残り（全国）</th>
                <th className="p-3 text-right">平均家賃（東京都区部）</th>
                <th className="p-3 text-right rounded-tr-lg">残り（東京都区部）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">単身（34歳以下）</td><td className="p-3 text-right whitespace-nowrap">144,736円</td><td className="p-3 text-right whitespace-nowrap">52,510円</td><td className="p-3 text-right whitespace-nowrap">＋82,754円</td><td className="p-3 text-right whitespace-nowrap">78,548円</td><td className="p-3 text-right whitespace-nowrap">＋56,716円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">2人</td><td className="p-3 text-right whitespace-nowrap">292,775円</td><td className="p-3 text-right whitespace-nowrap">67,498円</td><td className="p-3 text-right whitespace-nowrap">−80,273円</td><td className="p-3 text-right whitespace-nowrap">114,360円</td><td className="p-3 text-right whitespace-nowrap">−127,135円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">3人</td><td className="p-3 text-right whitespace-nowrap">321,321円</td><td className="p-3 text-right whitespace-nowrap">73,741円</td><td className="p-3 text-right whitespace-nowrap">−115,062円</td><td className="p-3 text-right whitespace-nowrap">130,513円</td><td className="p-3 text-right whitespace-nowrap">−171,834円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">4人</td><td className="p-3 text-right whitespace-nowrap">354,545円</td><td className="p-3 text-right whitespace-nowrap">79,445円</td><td className="p-3 text-right whitespace-nowrap">−153,990円</td><td className="p-3 text-right whitespace-nowrap">151,431円</td><td className="p-3 text-right whitespace-nowrap">−225,976円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※家賃は総務省「令和5年 住宅・土地統計調査」第123-1表の世帯人員別の平均（借家全体・家賃0円を含む）です（{CHECKED}確認）。残りは当サイトの計算です。公営住宅や社宅を含むため、募集中の物件の家賃とは異なります。</p>
        <p className="mb-10">
          単身なら、東京都区部の平均家賃を払っても月5万円以上が残ります。2人世帯は、住居以外の平均支出だけで28万円を超えるため、家賃を払うには支出を平均より減らすか、世帯の収入を増やす必要があります。家賃の割合の考え方は<Link href="/knowledge/tedori-19man-yachin/" className={link}>手取り19万円の家賃の目安</Link>も参考になります。
        </p>
        <h2>手取り28万円に必要な額面は月35.5万円</h2>
        <p className="mb-4">
          東京都・協会けんぽ・独身・40歳未満・賞与なしの前提では、手取りが28万円以上になる最小の額面は<strong>月355,000円（年収426万円）</strong>です。介護保険料が加わる40歳以上では、月358,000円（年収429.6万円）になります。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">引かれるもの（額面355,000円・40歳未満）</th>
                <th className="p-3 text-right rounded-tr-lg">月あたり</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">健康保険料（子ども・子育て支援金を含む）</td><td className="p-3 text-right whitespace-nowrap">18,144円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">厚生年金保険料</td><td className="p-3 text-right whitespace-nowrap">32,940円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">雇用保険料</td><td className="p-3 text-right whitespace-nowrap">1,775円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">所得税</td><td className="p-3 text-right whitespace-nowrap">5,500円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">住民税</td><td className="p-3 text-right whitespace-nowrap">16,067円</td></tr>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">手取り</td><td className="p-3 text-right whitespace-nowrap">280,574円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※令和8年の税制と保険料率による当サイトの試算です。所得税と住民税は年額を12で割っています。税率などの出典は<Link href="/knowledge/tedori-hayamihyo/" className={link}>手取りの早見表</Link>に掲載しています。</p>
        <p className="mb-10">
          配偶者や子どもを扶養している場合は、所得税と住民税が下がり、同じ額面でも手取りが増えます。額面が28万円の場合の手取りは<Link href="/knowledge/gesshu-28man-tedori/" className={link}>月収28万円の手取り</Link>をご覧ください。
        </p>
        <h2>手取り28万円で暮らすときの考え方</h2>
        <ul className="mb-10">
          <li><strong>単身</strong>：平均的な支出なら月約10万円が残ります。家賃を全国平均の5.3万円程度にすると、約8.3万円を貯蓄に回せます。</li>
          <li><strong>2人暮らし</strong>：平均の支出では月約3.7万円足りません。パートなどで世帯の手取りに4万円程度を加えると、平均的な支出とほぼ同じになります。</li>
          <li><strong>子どもがいる世帯</strong>：3人世帯は約6.2万円、4人世帯は約9.3万円の不足です。車の費用や通信費、保険料など、毎月決まって出ていく支出から見直すと効果が続きます。</li>
          <li><strong>収入を増やす</strong>：転職で額面を上げる場合は、基本給・残業代・賞与の内訳を分けて比べます。<Link href="/compare/salary-up/" className={link}>年収アップ実績の比較</Link>も参考にしてください。</li>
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
          <li><Link href="/knowledge/tedori-24man-hitorigurashi/" className={link}>手取り24万円の一人暮らし</Link></li>
          <li><Link href="/knowledge/gesshu-28man-tedori/" className={link}>月収28万円の手取り</Link></li>
          <li><Link href="/knowledge/tedori-gesshu-27man/" className={link}>手取り27万円の額面</Link></li>
          <li><Link href="/knowledge/tedori-gesshu-29man/" className={link}>手取り29万円の年収</Link></li>
          <li><Link href="/knowledge/tedori-45man-yachin/" className={link}>手取り45万円の家賃の目安</Link></li>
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
