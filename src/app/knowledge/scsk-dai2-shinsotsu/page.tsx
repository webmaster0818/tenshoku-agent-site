import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/scsk-dai2-shinsotsu/" },
  title: "SCSKに第二新卒で入れる？新卒採用は「職歴が無い方」が条件・キャリア採用183件で第二新卒の年収目安は450万〜650万円【公式で確認】",
  description:
    "SCSKに第二新卒で応募できるかを公式の募集要項で確認しました。新卒採用は職歴がない人が対象のため、正社員経験者はキャリア採用に応募します。公開求人183件の必須経験年数、業界未経験者歓迎の11件、第二新卒の年収目安も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "SCSKに第二新卒で入れる？応募窓口と求人の条件を公式で確認",
    description: "新卒採用の応募資格と、キャリア採用183件の必須経験年数・第二新卒の年収目安を公式サイトで確認しています。",
  },
};

const CHECKED = "2026年12月25日";
const link = "text-teal font-bold hover:underline";

const faq = [
  { q: "SCSKに第二新卒の採用枠はありますか？", a: "「第二新卒」という名前の採用枠は、2026年12月25日に確認した採用サイトには見当たりませんでした。職歴がある人はキャリア採用に応募します。モデル年収例に第二新卒の目安を示した求人が2件あります。" },
  { q: "SCSKの新卒採用に、正社員経験があっても応募できますか？", a: "応募できません。2027年度の新卒採用の応募資格に「職歴が無い方（アルバイト、インターンシップは除く）」とあります。" },
  { q: "文系・IT未経験の第二新卒でもSCSKに入れますか？", a: "キャリア採用の求人は、ほとんどがITの開発・運用や営業などの実務経験を必須としています。新卒採用はプログラミング未経験でも応募できますが、職歴がないことが条件です。IT未経験の人は、別の会社で実務経験を積んでから応募する方法もあります。" },
  { q: "SCSKのキャリア採用はどこから応募しますか？", a: "SCSKのキャリア採用ホームページから求人を選んでエントリーします。電話・郵便・FAXでの応募は受け付けていません。" },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "SCSK 新卒採用 募集要項", url: "https://www.scsk.jp/recruit/saiyo/recruit/recruit-info.html" },
  { label: "SCSK 新卒採用 採用FAQ", url: "https://www.scsk.jp/recruit/saiyo/recruit/faq.html" },
  { label: "SCSK キャリア採用", url: "https://www.scsk.jp/recruit/career/index.html" },
  { label: "SCSK キャリア採用 求人一覧", url: "https://hrmos.co/pages/scsk-recruit/jobs" },
  { label: "SCSK 求人票：海外店システム開発技術者", url: "https://hrmos.co/pages/scsk-recruit/jobs/0028" },
  { label: "SCSK 求人票：銀行向けシステム開発（大阪）", url: "https://hrmos.co/pages/scsk-recruit/jobs/0292" },
  { label: "SCSK 求人票：ソフトウェア開発エンジニア（大宮・東京）", url: "https://hrmos.co/pages/scsk-recruit/jobs/0470" },
  { label: "SCSK 求人票：金融業界コンサルタント", url: "https://hrmos.co/pages/scsk-recruit/jobs/0420" },
  { label: "厚生労働省 女性の活躍推進企業データベース オープンデータ（2026年12月23日版）", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/opendata/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "SCSKに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">SCSKに第二新卒で入れる？新卒採用は「職歴が無い方」が条件・キャリア採用183件で第二新卒の年収目安は450万〜650万円【公式で確認】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">職歴なし</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">新卒採用の応募資格</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">183件</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">キャリア採用の公開求人</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">450万〜650万円</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">第二新卒を目安に含む年収例</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">3.9時間</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">正社員の月の平均残業時間</p>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">SCSKには第二新卒でも応募できますが、窓口は<strong>キャリア採用</strong>です。新卒採用の応募資格には「職歴が無い方（アルバイト、インターンシップは除く）」とあり、正社員として働いた経験がある人は対象になりません。キャリア採用の公開求人183件に「第二新卒歓迎」と題したものはありませんが、銀行向けシステム開発の2件が<strong>「第二新卒〜20代後半」を450万〜650万円の目安</strong>として示しています。IT分野の実務経験があれば応募できる求人もあります。</p>
          <p className="text-xs text-text-muted mt-3">SCSKの採用サイトとキャリア採用の求人票を2026年12月25日に確認しました。募集する職種は時期によって変わります。</p>
        </div>

<h2>新卒採用とキャリア採用の条件</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">項目</th>
<th className="p-3 text-left min-w-[7rem]">新卒採用（2027年度）</th>
<th className="p-3 text-left min-w-[7rem]">キャリア採用</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">応募資格</td><td className="p-3 text-text-secondary">2027年3月までに四年制大学・大学院を卒業・修了（見込み）で、職歴がないこと</td><td className="p-3 text-text-secondary">求人ごとの必須条件を満たすこと</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">第二新卒の応募</td><td className="p-3 text-text-secondary">職歴がない既卒の人だけ対象</td><td className="p-3 text-text-secondary">応募できる</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">給与</td><td className="p-3 text-text-secondary">大卒330,000円・院卒350,000円（月給）</td><td className="p-3 text-text-secondary">求人・経験によって決定</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">入社時期</td><td className="p-3 text-text-secondary">2027年4月1日</td><td className="p-3 text-text-secondary">面接と選考合格後に相談して調整</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">仕事内容</td><td className="p-3 text-text-secondary">技術職・営業職・コーポレート職</td><td className="p-3 text-text-secondary">求人ごとに決まっている</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※SCSK 新卒採用 募集要項・キャリア採用 よくある質問。大卒の月給には、残業20時間相当分の業務手当46,900円と、学び手当・リモートワーク推進手当の各5,000円を含みます。</p>
<p className="mb-10">新卒採用の募集要項には、卒業時期の下限が書かれていません。卒業後に就職していない人は「2027年3月までに卒業」の条件に当てはまります。このほか、新卒採用には「非喫煙者、または、入社までに禁煙する意思がある方」という条件もあります。</p>
<h2>第二新卒の目安がある求人は2件</h2>
<p className="mb-4">公開求人183件の求人票を当サイトで全件確認したところ、「第二新卒」という言葉があったのは、金融システム部門の次の2件でした。いずれもモデル年収例の欄に、第二新卒の目安が示されています。</p>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">求人</th>
<th className="p-3 text-left min-w-[7rem]">必須条件</th>
<th className="p-3 text-left min-w-[7rem]">モデル年収例</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">【ポテンシャル】海外店システム開発技術者（東京・金融経験不問）</td><td className="p-3 text-text-secondary">システム開発・保守での設計やテストなどの経験、要件定義書などの作成経験、AWSなど基盤の設計・構築経験のいずれか</td><td className="p-3 text-text-secondary">メンバークラス450万〜650万円（第二新卒〜20代後半）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">銀行向けシステム開発・将来のリーダー層（大阪）</td><td className="p-3 text-text-secondary">金融系アプリケーション開発（PL/I、COBOL）と、成果物の責任を担った経験</td><td className="p-3 text-text-secondary">メンバークラス450万〜650万円（第二新卒〜20代後半）</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※SCSK キャリア採用の求人票（2026年12月25日確認）。募集名は当サイトで短くしています。どちらの求人も、チームリーダークラスは650万〜900万円（20代後半〜30代）が目安です。</p>
<h2>公開求人183件の必須経験年数</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">必須条件に書かれた経験年数</th>
<th className="p-3 text-right">件数</th>
<th className="p-3 text-right">割合</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">年数の記載なし</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">106件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">57.9%</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">1〜2年</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">14件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">7.7%</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">3年</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">39件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">21.3%</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">5年</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">24件</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">13.1%</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※当サイトの集計。求人票の必須条件の文章から機械的に数えた目安で、複数の年数がある場合は最も長い年数で数えています。</p>
<p className="mb-10">半数以上の求人は年数を示していません。ただし、年数の記載がない求人も、サーバーの設計・構築やIT営業など、特定の実務経験を求めるものが中心です。IT業界で1〜2年働いた第二新卒の人は、年数の記載がない求人から、自分の担当業務と重なるものを探すと候補が見つかりやすくなります。</p>
<h2>「業界未経験者歓迎」は11件、IT経験は必要</h2>
<p className="mb-4">職種名に「モビリティ/業界未経験者歓迎」とある求人は11件です。ここでの未経験は自動車業界の経験を指し、ITの実務経験は必要です。</p>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">求人</th>
<th className="p-3 text-left min-w-[7rem]">必須条件</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">戦略的パートナーシップに伴うソフトウェア開発エンジニア（大宮・東京、宇都宮、大阪の3件）</td><td className="p-3 text-text-secondary">自動車業界に興味があり、何らかのIT技術関連分野の実務経験があること</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">自動運転・運転支援システムの開発エンジニア（大宮・東京、宇都宮の2件）</td><td className="p-3 text-text-secondary">ソフトウェア開発業務（何らかのプログラミング経験）、または製品開発のシステム開発業務</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">デジタルコックピットシステム開発エンジニア（大宮・東京）</td><td className="p-3 text-text-secondary">IT技術関連分野の実務経験、または顧客・パートナー企業とのコミュニケーション能力</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">プロジェクトマネージャー、管理職候補（3件）</td><td className="p-3 text-text-secondary">プロジェクトマネージャとしての3年以上の実務経験</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">セキュリティエンジニア、AIを活用したDX推進エンジニア（各1件）</td><td className="p-3 text-text-secondary">セキュリティの法規対応・実務経験、またはAIを使った開発の経験</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※SCSK キャリア採用の求人票。第二新卒の人が条件を満たしやすいのは、上の3行・6件です（当サイトの判断）。</p>
<p className="mb-10">ITの実務経験がない第二新卒の人が応募できる求人は少なく、金融業界コンサルタントの求人に「ポテンシャル応募の場合は（中略）未経験可」という条件がある程度です。この求人も、金融業界での業務経験を歓迎条件に挙げています。</p>
<h2>採用の人数と働き方</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">項目</th>
<th className="p-3 text-left min-w-[7rem]">数値</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">中途採用の実績</td><td className="p-3 text-text-secondary">168人（男性141人・女性27人）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">新卒採用の実績（総合職・2025年度）</td><td className="p-3 text-text-secondary">333人</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">平均残業時間（正社員・月）</td><td className="p-3 text-text-secondary">3.9時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">年次有給休暇の取得率（正社員）</td><td className="p-3 text-text-secondary">88.6%（17.1日）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">採用の競争倍率（正社員）</td><td className="p-3 text-text-secondary">男性85.5倍・女性89.3倍</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※新卒採用の実績はSCSK 採用FAQ、そのほかは厚生労働省「女性の活躍推進企業データベース」（2026年12月23日版・2026年3月時点）。</p>
<p className="mb-10">データベースの平均残業時間3.9時間は正社員全体の平均です。個別の求人票には「平均残業25h」と書かれたものもあり、部署による差があります。応募する部署の残業時間は、求人票と面接で確認してください。会社全体の平均年収は<Link href="/company/scsk/" className={link}>SCSKの企業ページ</Link>に掲載しています。</p>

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
          <li><Link href="/company/scsk/" className={link}>SCSKの平均年収と転職</Link></li>
          <li><Link href="/knowledge/nttdata-dai2-shinsotsu/" className={link}>NTTデータに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/fujitsu-dai2-shinsotsu/" className={link}>富士通に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/sumitomo-corp-dai2-shinsotsu/" className={link}>住友商事に第二新卒で入れるか</Link></li>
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
