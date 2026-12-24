import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/calbee-dai2-shinsotsu/" },
  title: "カルビーに第二新卒で入れる？新卒採用は「職歴のない方」が条件・中途は公式サイトに窓口なし【2028年4月入社の要項で確認】",
  description:
    "カルビーに第二新卒で応募できるかを公式の募集要項で確認しました。2028年4月入社の新卒採用は2027年3月以降の卒業で職歴のない人が対象です。中途採用は公式サイトに応募窓口がなく、求人サイトやエージェント経由です。中途採用62人の実績も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "カルビーに第二新卒で入れる？応募できる窓口を公式で確認",
    description: "新卒採用の応募条件と募集コースの日程、中途採用の探し方、採用人数を公式サイトと公的データで確認しています。",
  },
};

const CHECKED = "2026年12月25日";
const link = "text-teal font-bold hover:underline";

const faq = [
  { q: "カルビーに第二新卒の採用枠はありますか？", a: "「第二新卒」という名前の採用枠は、2026年12月25日に確認した採用サイトには見当たりませんでした。新卒採用は職歴のない人が対象のため、職歴がある人は中途採用の求人を求人サイトやエージェントで探すことになります。" },
  { q: "カルビーの中途採用に公式サイトから応募できますか？", a: "公式サイトに中途採用の応募窓口は見当たりません。公式FAQでは、求人サイト・情報誌などを確認のうえ、掲載元のエージェントへ問い合わせるよう案内しています。" },
  { q: "カルビーの新卒採用に既卒でも応募できますか？", a: "2028年4月入社の要項は、2027年3月から2028年3月末までに卒業・修了見込みで職歴のない人が対象です。2026年12月の時点ですでに卒業している人は、この条件に入りません。条件に当てはまらない人は、新卒採用担当に個別に相談するよう案内されています。" },
  { q: "カルビーの選考に有利な学部や資格はありますか？", a: "公式FAQでは、有利・不利な学部や学科の区別はなく、資格の有無が選考に影響することもないと回答しています。ただし、グローバルコースにはTOEIC800点以上などの参加要件があります。" },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "カルビー 新卒採用（2028年4月入社）募集要項", url: "https://calbee.snar.jp/jobboard/detail.aspx?id=g4zl1AwV8N9_nEijnIlcoQ" },
  { label: "カルビー 採用サイト", url: "https://www.calbee.co.jp/recruit/" },
  { label: "カルビー 採用サイト FAQ", url: "https://www.calbee.co.jp/recruit/recruit/faq/" },
  { label: "カルビー 採用サイト 人財育成・働く環境", url: "https://www.calbee.co.jp/recruit/recruit/system/" },
  { label: "カルビー よくいただくご質問「採用（新卒・既卒）に関するお問合せ先」", url: "https://faq.calbee.co.jp/faq_detail.html?page=1&category=2367&id=1166" },
  { label: "厚生労働省 女性の活躍推進企業データベース オープンデータ（2026年12月23日版）", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/opendata/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "カルビーに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">カルビーに第二新卒で入れる？新卒採用は「職歴のない方」が条件・中途は公式サイトに窓口なし【2028年4月入社の要項で確認】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">職歴なし</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">2028年4月入社の新卒採用の条件</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">窓口なし</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">公式サイトの中途採用の応募</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">62人</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">中途採用の実績（男女計）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">約150倍</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">正社員の採用の競争倍率</p>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">カルビーの新卒採用は、第二新卒の人は原則として対象外です。2028年4月入社の要項は<strong>「2027年3月〜2028年3月末までに（中略）卒業/修了見込みの方で職歴のない方」</strong>を条件としています。職歴がある人は中途採用を探すことになりますが、公式サイトに中途採用の応募窓口はなく、公式FAQは<strong>求人サイトや情報誌を確認し、掲載元のエージェントに問い合わせる</strong>よう案内しています。中途採用の実績は62人あり、採用自体は行われています。</p>
          <p className="text-xs text-text-muted mt-3">カルビーの採用サイト・公式FAQと、厚生労働省のデータベースを2026年12月25日に確認しました。募集するコースと日程は年度によって変わります。</p>
        </div>

<h2>第二新卒の人が応募できるか</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">あなたの状況</th>
<th className="p-3 text-left min-w-[7rem]">新卒採用（2028年4月入社）</th>
<th className="p-3 text-left min-w-[7rem]">中途採用</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">正社員として働いた経験がある</td><td className="p-3 text-text-secondary">対象外（「職歴のない方」が条件）</td><td className="p-3 text-text-secondary">求人サイト・エージェントで求人を探す</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">2027年2月以前に卒業し、職歴がない</td><td className="p-3 text-text-secondary">要項の卒業時期に当てはまらない。採用担当に個別に相談できる</td><td className="p-3 text-text-secondary">求人ごとの条件による</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">2027年3月以降に卒業・修了し、職歴がない</td><td className="p-3 text-text-secondary">対象</td><td className="p-3 text-text-secondary">—</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※カルビー 新卒採用（2028年4月入社）のエントリー要項と公式FAQをもとにした当サイトの整理です（2026年12月25日確認）。</p>
<p className="mb-10">要項には「上記に当てはまらず個別に相談したいという方は、下記お問合せ先までご連絡ください」とあります。条件から外れる人の応募を認めるという意味ではありませんが、卒業時期だけが合わない人は、新卒採用担当のメール窓口に確認する方法があります。</p>
<h2>2028年4月入社の募集コースと日程</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">選考の区分</th>
<th className="p-3 text-left min-w-[7rem]">募集コース</th>
<th className="p-3 text-left min-w-[7rem]">受付の状況</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">早期選考①（2026年10月〜2027年1月末予定）</td><td className="p-3 text-text-secondary">生産技術、財務経理、法務・労務、グローバル（経営・製造支援）</td><td className="p-3 text-text-secondary">すべて受付終了</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">早期選考②（2027年1月〜3月末予定）</td><td className="p-3 text-text-secondary">生産、R＆D（研究）、R＆D（開発・その他）</td><td className="p-3 text-text-secondary">これから選考</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">通常選考（2027年2月〜6月初旬予定）</td><td className="p-3 text-text-secondary">ビジネス総合（営業）、ビジネス総合（企画・コーポレート）</td><td className="p-3 text-text-secondary">これから選考</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※カルビー 新卒採用の募集要項（2026年12月25日確認）。早期選考①のエントリーは、財務経理が2026年11月9日、ほかのコースが10月25日に締め切られました。</p>
<p className="mb-10">条件を満たす人は、早期選考②と通常選考の5コースが候補です。給与は大学卒が月292,500円、修士了が月312,500円（2026年度実績）で、年間休日は124日です。採用予定人数は、公式FAQで50名程度と案内されています。</p>
<h2>中途採用の探し方</h2>
<p className="mb-4">カルビーの公式FAQは、中途採用について「カルビーでは、既卒 (中途) 採用に関するお問合せを受け付けておりません。求人サイト・情報誌などをご確認のうえ、掲載元のエージェントへお問合せください。」と回答しています。採用サイトの内容も新卒向けで、中途の募集職種は載っていません。</p>
<ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
<li><strong>転職サイトで社名を検索する</strong>：求人が出ている時期だけ応募できます。新着の通知を設定しておくと見逃しにくくなります。</li>
<li><strong>転職エージェントに求人の有無を聞く</strong>：公式FAQが掲載元のエージェントへの問い合わせを案内しているため、担当者に確認する方法が合っています。複数のエージェントに聞くと、扱いの有無を比べられます。</li>
<li><strong>契約社員から正社員になる例もある</strong>：厚生労働省のデータベースでは、契約社員から正社員への転換が23人（男性12人・女性11人）ありました。すべての契約社員に転換の機会があるとは限らないため、応募の前に条件を確認してください。</li>
</ul>
<h2>採用の人数と競争倍率</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">項目</th>
<th className="p-3 text-right">男性</th>
<th className="p-3 text-right">女性</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">正社員の採用の競争倍率</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">149.7倍</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">150.3倍</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">中途採用の実績</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">41人</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">21人</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">契約社員から正社員への転換</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">12人</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">11人</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">正社員の平均勤続年数</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">12.2年</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">13.2年</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※厚生労働省「女性の活躍推進企業データベース」（2026年12月23日版・2026年3月時点）。競争倍率は新卒と中途を分けずに「正社員」として公表されています。</p>
<p className="mb-10">新卒の採用予定が50名程度なのに対し、中途採用の実績は62人です。集計の年度と範囲が異なるため単純な比較はできませんが、中途採用が新卒と同じくらいの規模で行われていることが分かります。第二新卒の人数や、中途採用で入社した人の年齢は公表されていません。</p>
<h2>給与と働き方</h2>
<p className="mb-4">正社員の月の平均残業時間は10.5時間、年次有給休暇の取得率は82.4%です（同データベース）。会社の制度としては、フルフレックスタイム制度やモバイルワーク制度があります。工場には交替勤務があり、日勤のほかに早朝から昼過ぎ、午後から夜、夜から早朝の時間帯が設定されています。</p>
<p className="mb-10">会社全体の平均年収と事業の内容は<Link href="/company/calbee/" className={link}>カルビーの企業ページ</Link>に掲載しています。食品メーカーを広く検討する場合は、第二新卒の応募条件が会社ごとに異なるため、<Link href="/knowledge/kikkoman-dai2-shinsotsu/" className={link}>キッコーマン</Link>や<Link href="/knowledge/ajinomoto-dai2-shinsotsu/" className={link}>味の素</Link>の条件とも比べてください。</p>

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
          <li><Link href="/company/calbee/" className={link}>カルビーの平均年収と転職</Link></li>
          <li><Link href="/company/shokuhin-salary/" className={link}>食品メーカーの年収ランキング</Link></li>
          <li><Link href="/knowledge/kikkoman-dai2-shinsotsu/" className={link}>キッコーマンに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/ajinomoto-dai2-shinsotsu/" className={link}>味の素に第二新卒で入れるか</Link></li>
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
