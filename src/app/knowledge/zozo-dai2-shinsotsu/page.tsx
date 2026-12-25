import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/zozo-dai2-shinsotsu/" },
  title: "ZOZOに第二新卒で入れる？新卒採用は2027年4月〜2028年3月の卒業見込みが条件・中途の公開求人は1件【公式で確認】",
  description:
    "ZOZOに第二新卒で応募できるかを公式の採用サイトで確認しました。2028年度の新卒採用は卒業見込みの人が対象で、既卒の人は条件に入りません。中途採用の公開求人は1件で、採用比率は中途が56％（2025年）です。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ZOZOに第二新卒で入れる？応募できる窓口を公式で確認",
    description: "新卒採用の応募資格、中途採用の求人とキャリア登録、新卒・中途の採用比率を公式サイトと公的データで確認しています。",
  },
};

const CHECKED = "2026年12月25日";
const link = "text-teal font-bold hover:underline";

const faq = [
  { q: "ZOZOに第二新卒の採用枠はありますか？", a: "「第二新卒」という名前の採用枠は、2026年12月25日に確認した採用サイトには見当たりませんでした。採用の窓口は新卒採用・中途採用・アルバイト採用・障がい者採用に分かれています。" },
  { q: "ZOZOの新卒採用に既卒で応募できますか？", a: "2028年度新卒の開発部門の募集要項と、サービスデザインの説明会の参加資格は、いずれも「2027年4月から2028年3月の間に」卒業・修了見込みの人です。2026年12月の時点ですでに卒業している人は、この条件に入りません。" },
  { q: "中途採用の求人が少ない場合はどうすればよいですか？", a: "中途採用のページは、希望の職種に募集がない場合にキャリア登録を使うよう案内しています。株式会社Bloomの「Bloomキャリア登録」を使う仕組みで、登録しておくと募集が出たときに案内を受けられる可能性があります。" },
  { q: "ZOZOは中途採用で何人くらい採用していますか？", a: "厚生労働省のデータベース（2026年3月時点）では、中途採用の実績は57人（男性40人・女性17人）です。採用サイトの採用比率では、2025年は新卒44％・中途56％でした。" },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "ZOZO 採用トップ", url: "https://corp.zozo.com/recruit/" },
  { label: "ZOZO 2028年度新卒_開発部門採用（募集要項）", url: "https://public.n-ats.hrmos.co/zozo/jobs/2296894206940880896" },
  { label: "ZOZO 【2028年新卒サービスデザイン】企業説明会", url: "https://public.n-ats.hrmos.co/zozo/events/2338658506400665600" },
  { label: "ZOZO ビジネス部門 新卒採用", url: "https://corp.zozo.com/recruit/business/" },
  { label: "ZOZO 中途採用", url: "https://corp.zozo.com/recruit/mid-career/" },
  { label: "ZOZO 中途採用 募集中の職種", url: "https://corp.zozo.com/recruit/mid-career/search-job/" },
  { label: "ZOZO 数字で見るZOZO", url: "https://corp.zozo.com/recruit/statistics/" },
  { label: "厚生労働省 女性の活躍推進企業データベース オープンデータ（2026年12月25日版）", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/opendata/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "ZOZOに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">ZOZOに第二新卒で入れる？新卒採用は2027年4月〜2028年3月の卒業見込みが条件・中途の公開求人は1件【公式で確認】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">卒業見込み</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">2028年度新卒採用の条件</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">1件</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">中途採用の公開求人</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">56%</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">2025年の採用に占める中途の割合</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">57人</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">中途採用の実績（厚労省DB）</p>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">ZOZOの新卒採用は、第二新卒の人は原則として対象外です。2028年度新卒の開発部門の募集要項は、応募資格を<strong>「2027年4月から2028年3月の間に（中略）卒業見込みまたは修了見込みの方」</strong>としています。職歴がある人の窓口は中途採用ですが、2026年12月25日に公式の求人検索で表示された募集は<strong>セキュリティエンジニア（SOC）の1件</strong>だけでした。希望の職種がない場合は、キャリア登録を使うよう案内されています。</p>
          <p className="text-xs text-text-muted mt-3">ZOZOの採用サイトと、厚生労働省のデータベースを2026年12月25日に確認しました。求人の数は時期によって変わります。</p>
        </div>

<h2>第二新卒の人が応募できるか</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">あなたの状況</th>
<th className="p-3 text-left min-w-[7rem]">新卒採用（2028年度）</th>
<th className="p-3 text-left min-w-[7rem]">中途採用</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">大学などを卒業して働いている</td><td className="p-3 text-text-secondary">対象外（卒業見込みが条件）</td><td className="p-3 text-text-secondary">公開求人の条件を満たせば応募できる。募集がなければキャリア登録</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">卒業後、働いていない</td><td className="p-3 text-text-secondary">対象外（同上）</td><td className="p-3 text-text-secondary">同上</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">2027年4月〜2028年3月に卒業・修了見込み</td><td className="p-3 text-text-secondary">対象（職種ごとの条件あり）</td><td className="p-3 text-text-secondary">—</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※ZOZO 2028年度新卒_開発部門採用の募集要項、2028年新卒サービスデザイン説明会の参加資格、中途採用ページをもとにした当サイトの整理です（2026年12月25日確認）。</p>
<p className="mb-10">開発部門の募集要項では、卒業時期に加えて、エンジニア職は「授業や研究以外での開発経験」、データサイエンティスト職は統計の専門知識とデータ分析の経験が求められています。開発部門の本選考のエントリーは2026年11月30日に締め切られました。ビジネス部門の新卒採用ページは配属予定の本部とジョブローテーションの方針を紹介していますが、応募資格の記載は確認できませんでした。</p>

<h2>新卒と中途の採用比率</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[5rem]">年</th>
<th className="p-3 text-right">新卒</th>
<th className="p-3 text-right">中途</th>
<th className="p-3 text-right">社員登用</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">2025年</td><td className="p-3 text-right text-text-secondary">44%</td><td className="p-3 text-right text-text-secondary">56%</td><td className="p-3 text-right text-text-secondary">0%</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">2024年</td><td className="p-3 text-right text-text-secondary">46%</td><td className="p-3 text-right text-text-secondary">49%</td><td className="p-3 text-right text-text-secondary">5%</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">2023年</td><td className="p-3 text-right text-text-secondary">20%</td><td className="p-3 text-right text-text-secondary">77%</td><td className="p-3 text-right text-text-secondary">3%</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">2022年</td><td className="p-3 text-right text-text-secondary">26%</td><td className="p-3 text-right text-text-secondary">61%</td><td className="p-3 text-right text-text-secondary">13%</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※ZOZO 採用サイト「数字で見るZOZO」（2026年12月25日確認）。</p>
<p className="mb-10">2022年から2025年まで、毎年の採用の半数以上を中途採用が占めています。2025年は中途が56％で、新卒の44％を上回りました。厚生労働省のデータベースでは中途採用の実績が57人（男性40人・女性17人、2026年3月時点）です。中途で入社する人は一定数いますが、公開求人は時期によって大きく増減するため、求人が少ない時期はキャリア登録で待つ方法が現実的です。</p>

<h2>中途採用の探し方</h2>
<ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
<li><strong>公式の求人検索を定期的に確認する</strong>：中途採用のページには、バックエンドエンジニア、営業、広告・マーケティング、バックオフィス、物流など15の職種区分と「オープンポジション」があります。2026年12月25日時点で募集が表示されていたのは情報セキュリティの1件でした。</li>
<li><strong>キャリア登録を使う</strong>：希望の職種に募集がない場合の窓口として、株式会社Bloomの「Bloomキャリア登録」が案内されています。</li>
<li><strong>グループ会社の求人も見る</strong>：ZOZOの求人一覧には株式会社ZOZO NEXTの求人も掲載されています。ZOZO NEXTの募集は「株式会社ZOZOとは異なります」と明記されているため、応募先の会社を確認してください。</li>
</ul>

<h2>働き方と社員の構成</h2>
<p className="mb-4">採用サイトによると、スタッフ数は1,662人（2025年度）、平均年齢は34.7歳で、20代が24.3％、30代が51.7％を占めます。平均残業時間は月12.5時間、有給取得率は83.1％（いずれも2025年度）で、厚生労働省のデータベースの値と一致しています。新卒の開発部門の月給は全員一律の基本給32万円に職能給を加えた額で、勤務はフルフレックスタイム制です。</p>
<p className="mb-10">会社全体の平均年収と中途採用の選考は<Link href="/company/zozo/" className={link}>ZOZOの企業ページ</Link>に掲載しています。IT・Web系の会社を広く検討する場合は、<Link href="/knowledge/mercari-dai2-shinsotsu/" className={link}>メルカリ</Link>や<Link href="/knowledge/cyberagent-dai2-shinsotsu/" className={link}>サイバーエージェント</Link>の条件とも比べてください。</p>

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
          <li><Link href="/company/zozo/" className={link}>ZOZOの平均年収と転職</Link></li>
          <li><Link href="/knowledge/mercari-dai2-shinsotsu/" className={link}>メルカリに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/lycorp-dai2-shinsotsu/" className={link}>LINEヤフーに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/nri-dai2-shinsotsu/" className={link}>野村総合研究所に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/magazinehouse-dai2-shinsotsu/" className={link}>マガジンハウスに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/ponycanyon-dai2-shinsotsu/" className={link}>ポニーキャニオンに第二新卒で入れるか</Link></li>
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
