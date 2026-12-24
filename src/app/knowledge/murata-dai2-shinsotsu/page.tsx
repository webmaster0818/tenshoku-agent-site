import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/murata-dai2-shinsotsu/" },
  title: "村田製作所に第二新卒で入れる？新卒採用は「最終学歴卒業後、3年以内」なら応募可・キャリア採用27件は経験者向けが中心【公式で確認】",
  description:
    "村田製作所に第二新卒で応募できるかを公式の募集要項で確認しました。新卒採用は総合職・一般職とも最終学歴卒業後3年以内なら応募できます。キャリア採用の求人27件の必須条件、総合職の初任給295,000円と想定年収500万〜980万円も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "村田製作所に第二新卒で入れる？新卒採用とキャリア採用を公式で確認",
    description: "新卒採用の既卒の条件と、キャリア採用27件の必須条件・想定年収を公式の募集要項で確認しています。",
  },
};

const CHECKED = "2026年12月25日";
const link = "text-teal font-bold hover:underline";

const faq = [
  { q: "村田製作所に第二新卒の採用枠はありますか？", a: "「第二新卒」という名前の採用枠は、2026年12月25日に確認した採用サイトには見当たりませんでした。最終学歴卒業後3年以内の人は、新卒採用の総合職・一般職に応募できます。" },
  { q: "村田製作所の新卒採用に、既卒でも応募できますか？", a: "応募できます。募集要項には、新卒ではなくても最終学歴卒業後3年以内であれば応募できると書かれています。総合職の2027年卒の募集は終了しており、2028年卒の日程は2027年3月に公開予定です。" },
  { q: "未経験でも村田製作所のキャリア採用に応募できますか？", a: "公開求人27件に「未経験歓迎」と明記したものはありませんでした。ただし、研究経験を実務経験の代わりに認める求人や、経験年数を原則不問とする求人があります。" },
  { q: "村田製作所のキャリア採用の選考はどのくらいかかりますか？", a: "書類選考、適性検査、一次面接、二次面接の順に進みます。書類の提出から内定の通知まで、おおよそ1〜2か月と案内されています。" },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "村田製作所 新卒 総合職採用 募集要項・待遇", url: "https://recruit.murata.com/ja-jp/freshers/managerial/outline/" },
  { label: "村田製作所 新卒 一般職採用 募集要項・待遇", url: "https://recruit.murata.com/ja-jp/freshers/general/outline/" },
  { label: "村田製作所 新卒 総合職採用 技術系選考プロセス", url: "https://recruit.murata.com/ja-jp/freshers/managerial/technology_process/" },
  { label: "村田製作所 新卒 総合職採用 事務系選考プロセス", url: "https://recruit.murata.com/ja-jp/freshers/managerial/business_process/" },
  { label: "村田製作所 キャリア採用 総合職 募集要項", url: "https://recruit.murata.com/ja-jp/career/managerial/" },
  { label: "村田製作所 キャリア採用 一般職 募集要項", url: "https://recruit.murata.com/ja-jp/career/general/" },
  { label: "村田製作所 採用情報 FAQ", url: "https://recruit.murata.com/ja-jp/faq/" },
  { label: "村田製作所 キャリア採用 募集職種一覧", url: "https://joblist.recruit.murata.com/job.phtml" },
  { label: "村田製作所 求人票：レーザ加工技術・光学技術開発", url: "https://joblist.recruit.murata.com/job.phtml?job_code=2433" },
  { label: "村田製作所 求人票：セールスエンジニア", url: "https://joblist.recruit.murata.com/job.phtml?job_code=2343" },
  { label: "村田製作所 求人票：デジタルBPRアーキテクト", url: "https://joblist.recruit.murata.com/job.phtml?job_code=2365" },
  { label: "厚生労働省 女性の活躍推進企業データベース オープンデータ（2026年12月23日版）", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/opendata/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "村田製作所に第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">村田製作所に第二新卒で入れる？新卒採用は「最終学歴卒業後、3年以内」なら応募可・キャリア採用27件は経験者向けが中心【公式で確認】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">3年以内</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">新卒採用に応募できる卒業後の期間</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">27件</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">キャリア採用の公開求人</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">0件</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">職種名に「第二新卒」とある求人</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">295,000円</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">総合職の初任給（学部卒）</p>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">村田製作所には第二新卒でも応募できます。新卒採用の募集要項に<strong>「新卒ではなくても（中略）最終学歴卒業後、3年以内」の人は応募できる</strong>と書かれており、総合職と一般職のどちらも対象です。一方、キャリア採用の公開求人27件には「第二新卒歓迎」の求人がなく、ほとんどが設計・開発などの実務経験を必須としています。職種を変えたい人は新卒採用、前職の技術を活かせる人はキャリア採用が現実的です。</p>
          <p className="text-xs text-text-muted mt-3">村田製作所の採用サイトとキャリア採用の求人票を2026年12月25日に確認しました。募集する職種と日程は時期によって変わります。</p>
        </div>

<h2>第二新卒が使える窓口の比較</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">窓口</th>
<th className="p-3 text-left min-w-[7rem]">応募の条件</th>
<th className="p-3 text-left min-w-[7rem]">待遇</th>
<th className="p-3 text-left min-w-[7rem]">受付の状況</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">新卒採用・総合職</td><td className="p-3 text-text-secondary">高専専攻科・大学・大学院を卒業見込み、または最終学歴卒業後3年以内</td><td className="p-3 text-text-secondary">学部卒295,000円・修士了316,000円（月給）</td><td className="p-3 text-text-secondary">2027年卒は終了。2028年卒の日程は2027年3月に公開予定</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">新卒採用・一般職</td><td className="p-3 text-text-secondary">大学・短大を卒業見込み、または最終学歴卒業後3年以内</td><td className="p-3 text-text-secondary">大学卒239,500円・短大卒223,000円（月給）</td><td className="p-3 text-text-secondary">地域ごとの採用。マイページで確認</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">キャリア採用・総合職</td><td className="p-3 text-text-secondary">求人ごとの必須条件を満たすこと</td><td className="p-3 text-text-secondary">基本給28万〜49万円・年収500万〜980万円</td><td className="p-3 text-text-secondary">27件を募集中</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">キャリア採用・一般職</td><td className="p-3 text-text-secondary">地域ごとに募集。詳細は公式が案内するエージェントのサイトで確認</td><td className="p-3 text-text-secondary">基本給224,500〜268,100円（京都・大阪地区）</td><td className="p-3 text-text-secondary">京都・大阪地区、横浜・みなとみらいで募集中</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※村田製作所 新卒採用（2027年採用版）・キャリア採用の募集要項（2026年12月25日確認）。初任給は2026年4月時点。キャリア採用・総合職の年収は、賞与と残業20時間を含めた会社の目安です。</p>
<h2>新卒採用に応募するときの注意点</h2>
<ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
<li><strong>数え方は「最終学歴卒業後、3年以内」</strong>：募集要項には職歴の有無についての記載がありません。正社員として働いている人が応募する場合の扱いは、採用担当に確認すると確実です。</li>
<li><strong>次の機会は2028年卒の募集</strong>：総合職は2027年卒の募集が終了しています。2028年卒の選考日程は2027年3月に公開予定です。入社までの期間が長くなるため、早く転職したい人には向きません。</li>
<li><strong>学校推薦は廃止</strong>：技術系総合職は2028年卒の採用から学校推薦の応募受付を終了し、自由応募だけになります。</li>
<li><strong>選考に対話型AI面接がある</strong>：適性検査（SPI）とエントリーシートの後、対話型AI面接、対面の個人面談の順に進みます。</li>
</ul>
<p className="mb-10">採用予定人数は、2027年採用版で技術系が200〜220名程度、事務系が30〜50名程度です。技術系の枠は事務系の4倍以上あり、理工系を卒業した人のほうが募集の規模は大きくなります。</p>
<h2>キャリア採用27件の必須条件</h2>
<p className="mb-4">キャリア採用サイトの求人票27件の必須条件を当サイトで確認しました。</p>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">確認した点</th>
<th className="p-3 text-right">件数</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">「第二新卒」という言葉がある</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">0件</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">必須条件に「3年以上」の経験年数がある</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">4件</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">必須条件に経験年数の数字がない</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">23件</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※村田製作所 キャリア採用の求人票27件を当サイトで集計。3年以上の4件は、グローバルセキュリティ、SAW／BAWデバイスの商品開発、社内のネットワーク担当、法務・コンプライアンスです。</p>
<p className="mb-4">経験年数の数字がない求人も、多くは回路設計、金型設計、システム開発などの実務経験を求めています。その中で、社会人経験の短い人が条件を満たしやすい求人は次の3件でした。</p>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">求人</th>
<th className="p-3 text-left min-w-[7rem]">必須条件の特徴</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">【滋賀】生産技術（レーザ加工技術・光学技術開発）</td><td className="p-3 text-text-secondary">理工系の基礎知識と、関連分野の研究または実務経験。大学・大学院・高専での研究経験を含む</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">【滋賀】セールスエンジニア（半導体新規商品の技術営業）</td><td className="p-3 text-text-secondary">電気・電子・半導体関連の設計、評価、技術営業などの経験。「年数は原則不問」</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">デジタルBPRアーキテクト</td><td className="p-3 text-text-secondary">必須条件は生成AIとクラウド技術の基礎的な知識</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※条件を満たしやすいかどうかは、求人票の必須条件をもとにした当サイトの判断です。</p>
<h2>給与と働き方</h2>
<p className="mb-4">キャリア採用・総合職の年収は500万〜980万円が目安です。新卒採用で入社した場合は、学部卒が月295,000円、修士了が月316,000円からの開始になります。キャリア採用の基本給の下限は28万円で、学部卒の初任給より低い金額です。社会人経験が短い人は、どちらの窓口でも入社時の月給に大きな差がつかない可能性があります。</p>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">項目</th>
<th className="p-3 text-left min-w-[7rem]">数値</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">年間休日</td><td className="p-3 text-text-secondary">123日（うるう年は124日）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">平均残業時間（正社員・月）</td><td className="p-3 text-text-secondary">16.1時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">年次有給休暇の取得率（正社員）</td><td className="p-3 text-text-secondary">75.7%</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">中途採用の実績</td><td className="p-3 text-text-secondary">141人（男性92人・女性49人）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">平均勤続年数（正社員）</td><td className="p-3 text-text-secondary">男性15.1年・女性12.4年</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※年間休日は村田製作所の募集要項、そのほかは厚生労働省「女性の活躍推進企業データベース」（2026年12月23日版・2026年3月時点。有給休暇の取得率は2024年10月〜2025年9月の実績）。</p>
<p className="mb-10">中途採用の実績には30歳未満の人も含まれますが、年齢別の内訳は公表されていません。会社全体の平均年収は<Link href="/company/murata/" className={link}>村田製作所の企業ページ</Link>に掲載しています。</p>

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
          <li><Link href="/company/murata/" className={link}>村田製作所の平均年収と転職</Link></li>
          <li><Link href="/knowledge/denso-dai2-shinsotsu/" className={link}>デンソーに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/mitsubishi-electric-dai2-shinsotsu/" className={link}>三菱電機に第二新卒で入れるか</Link></li>
          <li><Link href="/company/kyoto-salary/" className={link}>京都の企業 年収ランキング</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
          <li><Link href="/type/second-new-grad/" className={link}>第二新卒におすすめの転職エージェント</Link></li>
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
