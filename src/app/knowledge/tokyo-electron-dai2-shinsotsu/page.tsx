import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tokyo-electron-dai2-shinsotsu/" },
  title: "東京エレクトロンに第二新卒で入れる？職歴があるとキャリア採用・96件のうち「第二新卒歓迎」は1件【公式で確認】",
  description:
    "東京エレクトロンに第二新卒で応募できるかを公式サイトで確認しました。新卒採用は卒業後3年以内の既卒も対象ですが、職歴がある人はキャリア採用に応募します。求人96件の必須の経験年数の集計と、年数の条件がない求人も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "東京エレクトロンに第二新卒で入れる？応募条件を公式で確認",
    description: "新卒採用とキャリア採用の分かれ目、求人96件の必須の経験年数を公式サイトで確認しています。",
  },
};

const CHECKED = "2026年12月26日";
const link = "text-teal font-bold hover:underline";

const faq = [
  { q: "東京エレクトロンに第二新卒の採用枠はありますか？", a: "第二新卒専用の採用枠は確認できませんでした。キャリア採用の求人96件のうち、「第二新卒歓迎」と書かれているのは製品企画部の1件です。職歴がある人は、キャリア採用の求人ごとに応募します。" },
  { q: "卒業後3年以内なら、働いていても新卒採用に応募できますか？", a: "応募できません。公式FAQでは、卒業後3年以内の既卒者は新卒として応募できる一方、職歴がある人はキャリア採用への応募になると案内しています。" },
  { q: "経験が浅くても応募できる求人はありますか？", a: "必須条件に年数の記載がない求人が34件あります。宮城の機械エンジニア（設計）と電気エンジニア（設計）は、関連分野の専攻だけを必須条件としています。" },
  { q: "英語力は必要ですか？", a: "新卒採用のFAQでは、選考において英語力に対する基準はないと回答しています。キャリア採用では、英語でのメールやTOEICの点数を条件や目安とする求人があるため、求人ごとに確認してください。" },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "東京エレクトロングループ 新卒採用サイト 募集要項（選考フロー・FAQ）", url: "https://tel-special.com/recruit/" },
  { label: "東京エレクトロン キャリア採用サイト 募集要項", url: "https://careers-tel.jp/description/" },
  { label: "東京エレクトロングループ 求人一覧（HRMOS）", url: "https://hrmos.co/pages/tel/jobs" },
  { label: "東京エレクトロングループ 第二新卒歓迎の求人（製品企画部）", url: "https://hrmos.co/pages/tel/jobs/2000000000000000000000157" },
  { label: "厚生労働省 女性の活躍推進企業データベース オープンデータ（2026年12月25日版）", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/opendata/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "東京エレクトロンに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">東京エレクトロンに第二新卒で入れる？職歴があるとキャリア採用・96件のうち「第二新卒歓迎」は1件【公式で確認】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">卒業後3年以内</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">新卒採用に応募できる既卒者（職歴なし）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">1件</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">「第二新卒歓迎」と書かれた求人（96件中）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">34件</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">必須条件に年数の記載がない求人</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">98人</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">2025年度の中途採用（単体・厚労省DB）</p>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">東京エレクトロンは第二新卒の人も応募できますが、<strong>職歴の有無で窓口が分かれます</strong>。卒業後3年以内で職歴がない人は新卒採用、<strong>職歴がある人はキャリア採用</strong>です。キャリア採用の求人96件を当サイトで全件読んだところ、「第二新卒歓迎」と書かれた求人は1件で、必須条件に経験年数の記載がない求人は34件でした。</p>
          <p className="text-xs text-text-muted mt-3">東京エレクトロングループの新卒採用サイト・キャリア採用サイト・求人ページと、厚生労働省のデータベースを2026年12月26日に確認しました。求人の数は時期によって変わります。</p>
        </div>

<h2>第二新卒の人はどちらに応募するか</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[9rem]">あなたの状況</th>
<th className="p-3 text-left min-w-[6rem]">新卒採用</th>
<th className="p-3 text-left min-w-[6rem]">キャリア採用</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">卒業後3年以内で職歴がない</td><td className="p-3 text-text-secondary">応募できる</td><td className="p-3 text-text-secondary">求人ごとの必須条件を満たせば応募できる</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">卒業後3年以内で職歴がある</td><td className="p-3 text-text-secondary">応募できない（FAQでキャリア採用への応募と案内）</td><td className="p-3 text-text-secondary">応募先はこちら</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">卒業後3年を超えている</td><td className="p-3 text-text-secondary">応募できない</td><td className="p-3 text-text-secondary">応募先はこちら</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※東京エレクトロングループ新卒採用サイトの募集要項と応募・選考FAQをもとにした当サイトの整理です。</p>
<p className="mb-10">新卒採用の募集要項は、応募条件を「2027年3月卒業予定者および既卒者（卒業後3年以内）」としています。FAQでは年齢制限の質問に対して、<strong>「卒業後３年以内であれば既卒の方でも新卒として応募いただけます。それ以外、または職歴がある方はキャリア採用への応募となります。」</strong>と回答しています。会社員として働いた経験がある第二新卒の人は、卒業後3年以内でもキャリア採用が窓口になります。</p>

<h2>キャリア採用96件の必須の経験年数</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[9rem]">必須条件の年数</th>
<th className="p-3 text-right min-w-[6rem]">求人数</th>
<th className="p-3 text-right min-w-[6rem]">割合</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">年数の記載なし</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">34件</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">35.4％</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">1年以上</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">1件</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">1.0％</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">3年以上</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">34件</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">35.4％</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">5年以上</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">23件</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">24.0％</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">7年以上</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">4件</td><td className="p-3 text-text-secondary text-right whitespace-nowrap">4.2％</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※採用ページ（HRMOS）に掲載の108件から、障がい者採用9件と、社員紹介・カムバック採用3件を除いた96件を当サイトで集計しました。年数が複数ある求人は最も長い年数で分類しています。「記載なし」には、必須条件の欄がない求人9件を含みます。</p>
<p className="mb-4">最も多いのは3年以上と記載なしの各34件です。社会人3年目までの人が年数の条件だけで外れる求人は約6割ありますが、残りの約3分の1は年数ではなく、専攻や業務の経験で条件を示しています。求人には「経験年数は目安です」と書かれたものもあります。</p>
<p className="mb-10">対象は東京エレクトロン本体、東京エレクトロン宮城、東京エレクトロンFE、東京エレクトロンBPの求人です。テクノロジーソリューションズと九州は、それぞれ別の採用サイトでも募集しています。</p>

<h2>第二新卒の人が検討しやすい求人</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[9rem]">求人</th>
<th className="p-3 text-left min-w-[6rem]">必須条件（抜粋）</th>
<th className="p-3 text-left min-w-[6rem]">補足</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">TFFBU 製品企画部 新製品プロモーショングループ（赤坂）</td><td className="p-3 text-text-secondary">製造業またはBtoBの営業・マーケティング経験3年以上、レポート作成業務経験3年以上</td><td className="p-3 text-text-secondary">求人名に「第二新卒歓迎」と明記。半導体の経験よりも、関係者を巻き込む力や顧客折衝の力を重視</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">機械エンジニア（設計）（宮城）</td><td className="p-3 text-text-secondary">機械工学関連分野の専攻</td><td className="p-3 text-text-secondary">経験年数の記載なし</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">電気エンジニア（設計）（宮城）</td><td className="p-3 text-text-secondary">電気・電子工学関連分野の専攻</td><td className="p-3 text-text-secondary">経験年数の記載なし</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">プロセスエンジニア（宮城）</td><td className="p-3 text-text-secondary">化学・材料系・物理系の専攻で、エンジニアとしての業務経験</td><td className="p-3 text-text-secondary">半導体製造装置のプロセス経験がない異業界の出身者も在籍と記載</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">環境推進・ISO関連（府中）</td><td className="p-3 text-text-secondary">環境に関する業務経験1年以上、または学生時代に環境や環境法を専攻</td><td className="p-3 text-text-secondary">いずれか1つで可</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">東京エレクトロンFE フィールドエンジニア（府中・宮城・熊本・東広島）</td><td className="p-3 text-text-secondary">必須条件の欄なし</td><td className="p-3 text-text-secondary">国内外の出張・転勤あり。月給265,000円〜500,000円（府中の例・地域手当を含む）</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※各求人ページの記載から抜粋しました。募集は予告なく終了する場合があります。</p>
<p className="mb-10">求人名や本文に「第二新卒」と書かれた求人は、96件のうち<strong>1件だけ</strong>です。ただし、この求人も営業またはマーケティングの経験3年以上を必須としており、入社1〜2年目の人には条件が合いにくい内容です。理工系の専攻がある人は、専攻だけを必須条件とする宮城の設計職のほうが応募しやすい場合があります。</p>

<h2>新卒採用の条件と待遇</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[9rem]">項目</th>
<th className="p-3 text-left min-w-[6rem]">内容</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">応募条件</td><td className="p-3 text-text-secondary">2027年3月卒業予定者、卒業後3年以内の既卒者（総合職・一般職とも）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">募集学科</td><td className="p-3 text-text-secondary">全学部全学科</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">採用予定人数</td><td className="p-3 text-text-secondary">総合職300名（予定）、一般職は各勤務地で若干名</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">総合職の基本給</td><td className="p-3 text-text-secondary">博士了329,200円、修士了291,000円、学部卒・高専専攻科卒275,800円、短大卒・高専本科卒234,600円</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">地域手当</td><td className="p-3 text-text-secondary">月17,000円〜95,000円（勤務地と社宅・寮の利用の有無による）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">選考に進む条件</td><td className="p-3 text-text-secondary">マイページに掲載のイベントのいずれかに参加すること</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">選考の流れ</td><td className="p-3 text-text-secondary">エントリー → 説明会など → SPI → 応募書類 → 面接1〜3回 → 内々定</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※東京エレクトロングループの2027年3月卒業予定者向け募集要項です。グループ5社の一括採用で、基本給はグループ共通です。</p>
<p className="mb-10">既卒で職歴がない人は、この条件で学生と同じ選考に応募します。選考に進むには説明会や座談会への参加が必要なため、応募書類を出す前にマイページでイベントの日程を確認してください。職種ごとに定員に達しだい締め切るため、募集中の職種も同じページで確認できます。</p>

<h2>入社の難しさと採用の規模</h2>
<p className="mb-4">厚生労働省「女性の活躍推進企業データベース」によると、東京エレクトロン（単体）の2025年度の中途採用は98人（男性75人・女性23人）です。新卒採用のグループ300名（予定）と比べると、中途の採用人数は多くありません。会社全体の平均年収や選考の流れは<Link href="/company/tokyo-electron/" className={link}>東京エレクトロンへの転職</Link>に掲載しています。</p>
<p className="mb-10">半導体製造装置の業界を広く見る場合は、<Link href="/knowledge/disco-dai2-shinsotsu/" className={link}>ディスコの第二新卒採用</Link>や<Link href="/company/semiconductor-salary/" className={link}>半導体メーカーの年収ランキング</Link>もあわせて比較すると、応募先を選びやすくなります。</p>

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
          <li><Link href="/company/tokyo-electron/" className={link}>東京エレクトロンの平均年収と転職</Link></li>
          <li><Link href="/knowledge/disco-dai2-shinsotsu/" className={link}>ディスコに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/murata-dai2-shinsotsu/" className={link}>村田製作所に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/apple-dai2-shinsotsu/" className={link}>Appleに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/microsoft-dai2-shinsotsu/" className={link}>日本マイクロソフトに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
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
