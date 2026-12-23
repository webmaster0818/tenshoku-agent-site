import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/ajinomoto-white/" },
  title: "味の素はホワイト企業？有休取得率80%・自己都合の離職率1.8%・残業は月11.1時間を食品大手と比較【公式データで確認】",
  description:
    "味の素の働きやすさを公式データで確認しました。有給休暇の取得率は80%、自己都合の離職率は1.8%、新卒の3年後定着率は98.3%です。残業時間を食品・飲料の大企業と比べた位置と、総実労働時間から見た注意点も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "味の素はホワイト企業？有休・離職率・残業を食品大手と比較",
    description: "有給休暇の取得率、離職率、残業時間、男性の育休を、公式データと厚生労働省のデータベースで確認しています。",
  },
};

const CHECKED = "2026年12月24日";
const link = "text-teal font-bold hover:underline";

const faq = [
  { q: "味の素の残業時間はどのくらいですか？", a: "厚生労働省のデータベースの登録値は月平均11.1時間です。ただし、1日8時間・週40時間を超えた法定外残業だけの数値です。標準労働時間は7時間15分のため、会社の定時を超える時間は月24時間前後と試算できます（当サイト試算）。" },
  { q: "味の素の離職率は何%ですか？", a: "自己都合の退職者を対象にした離職率は、2025年度で1.8%です。2023年度は1.0%、2024年度は1.5%でした。新卒の3年後定着率は98.3%です。" },
  { q: "味の素の年間休日は何日ですか？", a: "新卒採用（Sales）の募集要項では、年間124日固定（閏年は125日）です。土日祝と年末年始に加え、創立記念日と5月1日・2日が休みです。" },
  { q: "味の素は男性も育休を取れますか？", a: "2025年度の男性の育児休業取得率は88%、平均取得日数は20日です。女性は取得率92%、平均419日でした。" },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "味の素グループ サステナビリティレポート2026 データ集（人事・労務データ）", url: "https://www.ajinomoto.co.jp/company/jp/ir/library/databook/main/00/teaserItems1/07/linkList/0/link/SR2026_data.pdf" },
  { label: "味の素グループ サステナビリティレポート2026（社会）", url: "https://www.ajinomoto.co.jp/company/jp/sustainability/pdf/2026/SR2026jp_social.pdf" },
  { label: "味の素 新卒採用 募集要項（Sales）", url: "https://www.ajinomoto.co.jp/company/jp/recruit/fresh/recruit/requirements-sales.html" },
  { label: "厚生労働省 女性の活躍推進企業データベース オープンデータ（2026年12月23日版）", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/opendata/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "味の素の残業時間・有休・離職率" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">味の素はホワイト企業？有休取得率80%・自己都合の離職率1.8%・残業は月11.1時間を食品大手と比較【公式データで確認】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">80%</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">有給休暇の取得率（2025年度）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">1.8%</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">自己都合の離職率（2025年度）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">98.3%</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">新卒の3年後定着率（2025年度）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">124日</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">年間休日（新卒 Salesの募集要項）</p>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">「ホワイト企業」に法律上の定義はないため、公表されている数値で確認します。味の素（株）は<strong>有給休暇の取得率80%、自己都合の離職率1.8%、新卒の3年後定着率98.3%</strong>で、休みやすさと定着の面では良い水準です。残業は月11.1時間ですが、これは<strong>法定労働時間を超えた分だけの数値</strong>です。1日の標準労働時間が7時間15分と短いため、会社の定時を超えて働く時間はこれより長くなります。</p>
          <p className="text-xs text-text-muted mt-3">味の素グループ サステナビリティレポート2026のデータ集と、厚生労働省「女性の活躍推進企業データベース」（2026年12月23日版）を当サイトで確認・集計しました。いずれも味の素（株）単体の値です。</p>
        </div>

<h2>残業・有休・育休を食品・飲料の大企業と比較</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">項目</th>
<th className="p-3 text-right">味の素</th>
<th className="p-3 text-right">比較対象の中央値</th>
<th className="p-3 text-left min-w-[7rem]">位置</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">月平均の残業時間</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">11.1時間</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">16.5時間</td><td className="p-3 text-text-secondary">これより短い会社は52社中12社</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">有給休暇の取得率</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">80%</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">73.7%</td><td className="p-3 text-text-secondary">これより高い会社は37社中8社</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">男性の育児休業取得率</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">88%</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">83.3%</td><td className="p-3 text-text-secondary">これより高い会社は51社中22社</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">管理職に占める女性の割合</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">16.0%</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">9.8%</td><td className="p-3 text-text-secondary">これより高い会社は105社中17社</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※比較対象は、従業員1,001人以上の「食料品、飲料・たばこ・飼料製造業」のうち、集計時点が2025年または2026年の会社（味の素は同データベースで「その他製造業」に登録されているため含みません）。項目ごとに登録している会社数が異なります。残業は「対象正社員」、有休と育休は「正社員」の値で登録した会社を集計しました。</p>
<p className="mb-10">4項目とも中央値より良い値です。残業時間は、味の素の公表範囲が「その他」、比較対象が「対象正社員」で、対象者の範囲が一致しない可能性があります。順位は目安として見てください。</p>
<h2>残業月11.1時間の読み方</h2>
<p className="mb-4">データベースの注記では、味の素の残業時間は「法定外残業時間」です。1日8時間・週40時間を超えた分だけを数えるため、標準労働時間の7時間15分から8時間までの45分は含まれません。区分別の残業時間は、基幹職（管理職）の男性16.4時間・女性13.2時間、一般職の男性10.6時間・女性6.1時間です。</p>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">計算の順番</th>
<th className="p-3 text-right">時間</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">所定労働時間（7時間15分×241日）</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">約1,747時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">有給休暇を取った分（15.3日×7時間15分）</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">−約111時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">残業がない場合の年間労働時間</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">約1,636時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">公表されている総実労働時間（2025年度）</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">1,920時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">差（会社の定時を超えた時間の目安）</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">約284時間・月あたり約24時間</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※年間休日124日の場合の勤務日241日で計算した当サイトの試算です。総実労働時間の対象者には短時間勤務者や管理職が含まれる可能性があり、実際の残業時間とは一致しません。</p>
<p className="mb-10">試算では、会社の定時を超えて働く時間は月24時間前後です。「月11.1時間」をそのまま1日30分の残業と受け取ると、入社後の実感と差が出ます。面接では、配属予定の部署について<strong>定時（7時間15分）を基準にした残業時間</strong>を質問すると確認できます。</p>
<h2>有休・離職率・労働時間の3年間の推移</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">項目</th>
<th className="p-3 text-right">2023年度</th>
<th className="p-3 text-right">2024年度</th>
<th className="p-3 text-right">2025年度</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">総実労働時間</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">1,902時間</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">1,914時間</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">1,920時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">有給休暇の取得率</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">78%</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">78%</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">80%</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">有給休暇の平均取得日数</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">15.3日</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">15.1日</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">15.3日</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">自己都合の離職率</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">1.0%</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">1.5%</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">1.8%</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">新卒の3年後定着率</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">98.9%</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">100.0%</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">98.3%</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">男性の育児休業取得率</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">81%</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">84%</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">88%</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">男性の育休の平均日数</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">16日</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">19日</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">20日</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※味の素グループ サステナビリティレポート2026 データ集「人事・労務データ」（味の素（株））。離職率は自己都合の退職者だけを対象にした値です。</p>
<p className="mb-10">男性の育休は取得率・日数とも伸びています。一方で、総実労働時間は3年間で18時間増え、自己都合の離職率も1.0%から1.8%に上がりました。離職率は低い水準ですが、数値の向きは良い方向ばかりではありません。平均勤続年数は18.9年、平均年齢は43.5歳です。</p>
<h2>休日と勤務時間の制度</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">項目</th>
<th className="p-3 text-left min-w-[7rem]">内容</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">年間休日</td><td className="p-3 text-text-secondary">124日固定（閏年は125日）。土日祝・年末年始のほか、創立記念日、5月1日・2日</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">標準労働時間</td><td className="p-3 text-text-secondary">7時間15分（本社・支社は8:15〜16:30）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">フレックスタイム制</td><td className="p-3 text-text-secondary">全事業所で導入</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">有給休暇</td><td className="p-3 text-text-secondary">初年度17日。時間単位の取得は年40時間まで</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">WLB休暇</td><td className="p-3 text-text-secondary">通常の有給休暇とは別に、連続3日間取得できる休暇（年1回）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">育児短時間勤務</td><td className="p-3 text-text-secondary">1日2時間30分を上限に、小学校4年生の始期まで</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">長時間労働の管理</td><td className="p-3 text-text-secondary">一般職は月40時間（一部職場は35時間）を超える残業に労働組合の事前承認が必要。月60時間超で健康アンケート、100時間超で産業医面談</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※年間休日・勤務時間は新卒採用（Sales）の募集要項、休暇・短時間勤務・労働時間の管理はサステナビリティレポート2026。職種や事業所によって勤務時間は異なります。</p>
<p className="mb-10">年間休日124日は、土日と祝日に加えて数日の会社休日がある水準です（<Link href="/knowledge/annual-holidays-120/" className={link}>年間休日120日の内訳</Link>と比べると分かりやすくなります）。始業が8時15分と早い点は、通勤時間とあわせて確認してください。</p>
<h2>入社前に確認しておきたい点</h2>
<ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
<li><strong>勤務地タイプ</strong>：新卒採用（Sales）の勤務地タイプは「グローバル型」で、初期配属先は会社が決めます。勤務地は東京・埼玉・新潟・大阪・広島など全国にあります。転居を避けたい人は、選考の早い段階で確認が必要です。</li>
<li><strong>男女の賃金の差</strong>：正規雇用の女性の賃金は、男性の75.0%です。会社は、同じ職務レベルなら賃金は同じで、差は主に管理職比率の違いによると説明しています。</li>
<li><strong>グループ会社との違い</strong>：ここまでの数値は味の素（株）のものです。味の素冷凍食品や味の素AGFなどのグループ会社は、制度も数値も別に確認してください。</li>
<li><strong>採用の難しさ</strong>：同データベースの2026年4月入社の新卒の競争倍率は、男性95.6倍、女性114.8倍です。応募資格は<Link href="/knowledge/ajinomoto-dai2-shinsotsu/" className={link}>味の素に第二新卒で入れるか</Link>にまとめています。</li>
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
          <li><Link href="/company/ajinomoto/" className={link}>味の素の平均年収と転職</Link></li>
          <li><Link href="/knowledge/ajinomoto-dai2-shinsotsu/" className={link}>味の素に第二新卒で入れるか</Link></li>
          <li><Link href="/company/shokuhin-salary/" className={link}>食品・飲料業界の年収ランキング</Link></li>
          <li><Link href="/knowledge/nitori-white/" className={link}>ニトリの残業時間・休日</Link></li>
          <li><Link href="/knowledge/zangyo-average/" className={link}>残業時間の平均</Link></li>
          <li><Link href="/knowledge/kikkoman-dai2-shinsotsu/" className={link}>キッコーマンに第二新卒で入れるか</Link></li>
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
