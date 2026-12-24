import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/mitsubishi-electric-dai2-shinsotsu/" },
  title: "三菱電機に第二新卒で入れる？「第2新卒採用」と経験者採用のどちらかを選べる・待遇と評価基準の違い【公式で確認】",
  description:
    "三菱電機に第二新卒で応募できるかを公式サイトで確認しました。就労経験がある人は第2新卒採用と経験者採用のどちらかを選べ、同じ年度の併願はできません。初任給・評価基準・入社時期の違いと、経験者採用311件のうち第二新卒を歓迎する求人も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "三菱電機に第二新卒で入れる？2つの窓口の違いを公式で確認",
    description: "第2新卒採用と経験者採用の処遇・評価基準・入社時期の違いと、第二新卒を歓迎する求人を公式サイトで確認しています。",
  },
};

const CHECKED = "2026年12月25日";
const link = "text-teal font-bold hover:underline";

const faq = [
  { q: "三菱電機に第二新卒の採用枠はありますか？", a: "あります。三菱電機は公式サイトで「第2新卒採用」を案内しています。新卒採用と同じ技術系総合職・事務系総合職の窓口から応募し、初任給などの条件も新卒採用と同じです。" },
  { q: "第2新卒採用と経験者採用の両方に応募できますか？", a: "同じ年度の併願はできません。公式FAQでは、翌年度以降に別の採用区分へ応募することは可能と回答しています。" },
  { q: "三菱電機の第2新卒採用に年齢制限はありますか？", a: "ありません。公式FAQでは、就労経験の有無にかかわらず、年齢制限や最終学歴卒業後の経過年数の制限は行っていないと回答しています。" },
  { q: "文系の第二新卒でも応募できますか？", a: "応募できます。第2新卒採用の事務系総合職は全学部・全学科が対象で、営業、資材調達、人事・総務、経理・財務などの職種があります。一方、経験者採用で「第二新卒」に触れた5件の求人はすべて技術系でした。" },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "三菱電機 第2新卒と経験者採用について", url: "https://www.mitsubishielectric.co.jp/saiyo/career/recruit/2graduates/index.html" },
  { label: "三菱電機 新卒採用 募集要項・選考フロー・応募受付期間", url: "https://www.mitsubishielectric.co.jp/saiyo/graduates/recruit/info/index.html" },
  { label: "三菱電機 新卒採用 事務系の選考フロー", url: "https://www.mitsubishielectric.co.jp/saiyo/graduates/recruit/info/info_office/index.html" },
  { label: "三菱電機 新卒採用 よくあるご質問", url: "https://www.mitsubishielectric.co.jp/saiyo/graduates/recruit/faq/index.html" },
  { label: "三菱電機 経験者採用 よくあるご質問", url: "https://www.mitsubishielectric.co.jp/saiyo/career/recruit/faq/index.html" },
  { label: "三菱電機 経験者採用 採用データ", url: "https://www.mitsubishielectric.co.jp/saiyo/career/recruit/data/index.html" },
  { label: "三菱電機 経験者採用 職種一覧", url: "https://progres02.jposting.net/pgmitsubishielectric/u/job.phtml" },
  { label: "三菱電機 求人票：受配電システム製作所 ポジションサーチ", url: "https://progres02.jposting.net/pgmitsubishielectric/u/job.phtml?job_code=1071" },
  { label: "三菱電機 求人票：電力システム製作所 オープンポジション", url: "https://progres02.jposting.net/pgmitsubishielectric/u/job.phtml?job_code=2821" },
  { label: "三菱電機 求人票：パワーデバイス製作所（熊本）", url: "https://progres02.jposting.net/pgmitsubishielectric/u/job.phtml?job_code=3694" },
  { label: "三菱電機 求人票：姫路事業所", url: "https://progres02.jposting.net/pgmitsubishielectric/u/job.phtml?job_code=2299" },
  { label: "三菱電機 求人票：受配電システム製作所（香川）", url: "https://progres02.jposting.net/pgmitsubishielectric/u/job.phtml?job_code=3546" },
  { label: "厚生労働省 女性の活躍推進企業データベース オープンデータ（2026年12月23日版）", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/opendata/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "三菱電機に第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">三菱電機に第二新卒で入れる？「第2新卒採用」と経験者採用のどちらかを選べる・待遇と評価基準の違い【公式で確認】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">2つ</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">就労経験がある人が選べる窓口</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">併願不可</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">同じ年度の第2新卒採用と経験者採用</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">287,000円</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">第2新卒採用の初任給（学部卒・2026年度）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">5件</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">第二新卒に触れた経験者採用の求人（311件中）</p>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">三菱電機には、公式に<strong>「第2新卒採用」</strong>の窓口があります。最終学歴の卒業後に就労経験がある人は、第2新卒採用と経験者採用のどちらかを自分で選べます。第2新卒採用は新卒採用の一部で、初任給などの条件は新卒と同じ、評価の対象は基礎的な能力です。経験者採用は職務の習熟度やスキルで評価され、処遇も経験によって決まります。<strong>同じ年度に両方へ応募することはできない</strong>ため、先にどちらで受けるかを決める必要があります。</p>
          <p className="text-xs text-text-muted mt-3">三菱電機の採用サイトと経験者採用の求人票を2026年12月25日に確認しました。募集する職種は時期によって変わります。</p>
        </div>

<h2>第2新卒採用と経験者採用の違い</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">項目</th>
<th className="p-3 text-left min-w-[7rem]">第2新卒採用</th>
<th className="p-3 text-left min-w-[7rem]">経験者採用</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">対象</td><td className="p-3 text-text-secondary">最終学歴の卒業後に就労経験がある人（インターンシップは除く）</td><td className="p-3 text-text-secondary">最終学歴の卒業後に就労経験がある人（求人ごとの条件あり）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">処遇</td><td className="p-3 text-text-secondary">通常の新卒採用と同じ</td><td className="p-3 text-text-secondary">経験・能力を考慮して決定</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">選考で見られる点</td><td className="p-3 text-text-secondary">活躍できる基礎的な能力の有無</td><td className="p-3 text-text-secondary">職務の習熟度・スキルの高さと、活用できるか</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">公式が勧める人</td><td className="p-3 text-text-secondary">職務経験で得たスキルを活かしたい人、未経験の職種・事業に挑戦したい人</td><td className="p-3 text-text-secondary">経験のある職種・事業で専門性を深めたい人</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">入社時期</td><td className="p-3 text-text-secondary">4月1日</td><td className="p-3 text-text-secondary">内定後おおむね2〜3か月以内</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">応募の単位</td><td className="p-3 text-text-secondary">技術系総合職・事務系総合職</td><td className="p-3 text-text-secondary">事業所別・職種別の求人</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※三菱電機「第2新卒と経験者採用について」。就労経験がない既卒の人は、通常の新卒採用の扱いになります。</p>
<p className="mb-10">選び方の目安は、前職と同じ職種を続けるかどうかです。職種を変えたい人は、スキルの高さを評価の中心にしない第2新卒採用が合います。前職の経験をそのまま使える求人がある人は、処遇に経験が反映される経験者採用を検討する価値があります。</p>
<h2>第2新卒採用の応募条件と初任給</h2>
<ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
<li><strong>対象</strong>：2027年4月1日に入社でき、国内外の大学（院）を卒業済みまたは卒業見込みで、国内外の拠点を問わず勤務できる人。高専専攻科も含まれます。</li>
<li><strong>年齢制限なし</strong>：公式FAQでは「就労経験の有無にかかわらず、年齢制限（含：浪人・留年などの年数制限、最終学歴卒業後の経過年数の制限）は行っていません」と回答しています。卒業後3年以内といった条件はありません。</li>
<li><strong>初任給</strong>：学部卒が月287,000円、修士了が月314,000円（いずれも2026年度）。</li>
<li><strong>応募は年度に1回</strong>：同じ年度の募集には一度しか応募できず、技術系と事務系の併願もできません。</li>
</ul>
<p className="mb-10">2027年4月入社の応募は2026年3月1日から受付が始まっていました。その後の締切日は採用サイトのページに掲載がなく、マイページで確認する必要があります。採用サイトには2028年の新規登録の案内もあるため、次の年度の応募を考えている人は早めに登録しておくと日程を把握できます。</p>
<h2>経験者採用311件のうち、第二新卒に触れた求人は5件</h2>
<p className="mb-4">経験者採用の求人票311件を当サイトで全件確認したところ、「第二新卒」という言葉が入っていたのは次の5件でした。</p>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">求人</th>
<th className="p-3 text-left min-w-[7rem]">第二新卒の扱い</th>
<th className="p-3 text-left min-w-[7rem]">想定年収</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">受配電システム製作所 技術系総合職（ポジションサーチ）</td><td className="p-3 text-text-secondary">「第二新卒含め、幅広い人材を募集」。電気・機械いずれかの知見が必要</td><td className="p-3 text-text-secondary">450万〜1,000万円（25歳のモデル年収470万円程度）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">電力システム製作所 技術系総合職（オープンポジション）</td><td className="p-3 text-text-secondary">第二新卒・未経験も対象。電気の基礎知識が必須で、学生時代の学習も含む</td><td className="p-3 text-text-secondary">450万〜1,200万円</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">パワーデバイス製作所（熊本）SiC半導体のプロセス改善</td><td className="p-3 text-text-secondary">第二新卒・実務未経験者は、半導体や材料などの研究をしていれば応募できる</td><td className="p-3 text-text-secondary">450万〜900万円</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">姫路事業所 モータコントロールユニットの設計</td><td className="p-3 text-text-secondary">「第二新卒も歓迎」。機構・製品設計の実務経験（目安2年以上）が必要</td><td className="p-3 text-text-secondary">500万〜1,000万円</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">受配電システム製作所（香川）受配電設備のスマート保安</td><td className="p-3 text-text-secondary">設計・保守などの実務経験（目安3年以上）を挙げたうえで、「受配電設備の実務未経験、第二新卒の方も歓迎」と記載</td><td className="p-3 text-text-secondary">450万〜1,000万円</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※三菱電機 経験者採用の求人票（2026年12月25日確認）。募集名は当サイトで短くしています。</p>
<p className="mb-10">5件はいずれも技術系です。このほか、職種名に「ポテンシャル歓迎」「未経験」「経験不問」などと入る求人が20件ありました（上の表と重なるものを含みます）。ただし「業界未経験歓迎」の多くは、システム開発などの実務経験を必須としています。職種名だけで判断せず、登録資格の欄を確認してください。</p>
<p className="mb-10">必須条件に経験年数の数字が書かれていた求人は60件で、内訳は3年が40件、5年以上が14件、1〜2年が6件でした。残る251件は年数を示していませんが、多くは特定の実務経験を求めています。件数は求人票の文章から機械的に数えた目安で、複数の年数がある場合は最も長い年数で数えています。</p>
<h2>採用の人数と働き方</h2>
<p className="mb-4">経験者採用の実績は、2021年度の400人から増え、2023年度と2024年度は1,000人規模、2025年度は800人でした。公式サイトは「2022年度以降は新卒採用に近い規模で推移」と説明しています。第2新卒採用だけの人数は公表されていません。</p>
<p className="mb-10">厚生労働省の女性の活躍推進企業データベース（2026年3月時点）では、月の平均残業時間は総合職の事務系が25.4時間、技術系が25.6時間、年次有給休暇の取得率は正社員で98.3%です。会社全体の平均年収は<Link href="/company/mitsubishi-electric/" className={link}>三菱電機の企業ページ</Link>に掲載しています。</p>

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
          <li><Link href="/company/mitsubishi-electric/" className={link}>三菱電機の平均年収と転職</Link></li>
          <li><Link href="/knowledge/hitachi-dai2-shinsotsu/" className={link}>日立製作所に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/panasonic-dai2-shinsotsu/" className={link}>パナソニックに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/denso-dai2-shinsotsu/" className={link}>デンソーに第二新卒で入れるか</Link></li>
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
