import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/jr-east-dai2-shinsotsu/" },
  title: "JR東日本に第二新卒で入れる？経験者採用の地域総合職は「職務経歴は問いません」・新卒採用も過去3年度の卒業者が対象【公式で確認】",
  description:
    "JR東日本に第二新卒で応募できるかを公式の募集要項で確認しました。経験者採用の地域総合職は高卒以上で職務経歴不問、駅・乗務員の仕事は未経験者も歓迎です。新卒採用も過去3年度の卒業者が対象です。選考日程、27歳の年収例、競争倍率も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "JR東日本に第二新卒で入れる？2つの応募窓口を公式で確認",
    description: "経験者採用と新卒採用の応募資格、選考の日程、給与と勤務条件を公式の募集要項で確認しています。",
  },
};

const CHECKED = "2026年12月24日";
const link = "text-teal font-bold hover:underline";

const faq = [
  { q: "JR東日本に第二新卒の採用枠はありますか？", a: "「第二新卒」という名前の採用枠は、2026年12月24日に確認した募集要項には見当たりませんでした。職歴がある人は経験者採用の地域総合職に、職務経歴を問わず応募できます。" },
  { q: "鉄道の仕事が未経験でも応募できますか？", a: "応募できます。経験者採用の「地域ソリューション・駅・乗務員」は、必須の経験・スキルがなく「職種・業種未経験の方も歓迎です」と案内されています。" },
  { q: "高卒でもJR東日本の経験者採用に応募できますか？", a: "応募できます。経験者採用の応募資格は、3コースとも「高等学校卒業以上の方」です。総合職とジョブ型は、これに加えて職種に関連した十分な経験と能力が求められます。" },
  { q: "JR東日本の新卒採用に年齢制限はありますか？", a: "新卒採用のよくある質問では「年齢制限はありません」と回答しています。ただし、卒業時期の条件があり、2027年4月入社の募集では2023年4月以降に卒業した人が対象でした。" },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "JR東日本 経験者採用 募集要項（地域総合職）", url: "https://recruit-midcareer.jreast.co.jp/area-position/" },
  { label: "JR東日本 経験者採用 募集要項（総合職）", url: "https://recruit-midcareer.jreast.co.jp/general-position/" },
  { label: "JR東日本 経験者採用 募集要項（ジョブ型）", url: "https://recruit-midcareer.jreast.co.jp/job-type/" },
  { label: "JR東日本 経験者採用 地域ソリューション・駅・乗務員", url: "https://recruit-midcareer.jreast.co.jp/positions/area_regional-solution/" },
  { label: "JR東日本 新卒採用 募集要項（総合職）", url: "https://recruit.jreast.co.jp/general_position/" },
  { label: "JR東日本 新卒採用 募集要項（地域総合職）", url: "https://recruit.jreast.co.jp/area_position/" },
  { label: "JR東日本 新卒採用 よくある質問", url: "https://recruit.jreast.co.jp/faq/" },
  { label: "厚生労働省 女性の活躍推進企業データベース オープンデータ（2026年12月23日版）", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/opendata/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "JR東日本に第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">JR東日本に第二新卒で入れる？経験者採用の地域総合職は「職務経歴は問いません」・新卒採用も過去3年度の卒業者が対象【公式で確認】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">職歴不問</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">経験者採用・地域総合職の応募資格</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">過去3年度</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">新卒採用の対象になる卒業時期</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">約590万円</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">27歳の年収例（都内在住・諸手当込み）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">年4回</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">地域総合職の選考の回数</p>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">JR東日本には第二新卒でも応募できます。職歴がある人に合う窓口は<strong>経験者採用の地域総合職</strong>で、応募資格は「高等学校卒業以上」「職務経歴は問いません」の2つです。新卒採用も、2027年4月入社では<strong>2023年4月から2026年3月までに卒業した人</strong>を対象に含めていました。総合職とジョブ型の経験者採用は、職種に関連した「十分な経験および能力」が条件のため、社会人1〜2年目には難しい窓口です。</p>
          <p className="text-xs text-text-muted mt-3">JR東日本の経験者採用サイト・新卒採用サイトの募集要項を2026年12月24日に確認しました。募集する職種と日程は時期によって変わります。</p>
        </div>

<h2>第二新卒が使える窓口の比較</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">採用の区分</th>
<th className="p-3 text-left min-w-[7rem]">応募資格</th>
<th className="p-3 text-left min-w-[7rem]">第二新卒の応募</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">経験者採用・地域総合職</td><td className="p-3 text-text-secondary">高等学校卒業以上。「職務経歴は問いません」</td><td className="p-3 text-text-secondary">応募しやすい。未経験の職種にも応募できる</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">経験者採用・総合職</td><td className="p-3 text-text-secondary">高等学校卒業以上で、「募集職種の業務内容に関連した十分な経験および能力を有する方」</td><td className="p-3 text-text-secondary">関連する実務経験が必要</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">経験者採用・ジョブ型</td><td className="p-3 text-text-secondary">総合職と同じ条件</td><td className="p-3 text-text-secondary">関連する実務経験が必要</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">新卒採用（3コース共通・2027年4月入社）</td><td className="p-3 text-text-secondary">2026年4月〜2027年3月に卒業見込み、または2023年4月〜2026年3月に大学・大学院・高専・短大・専門学校等を卒業</td><td className="p-3 text-text-secondary">卒業時期が合えば対象。募集は締め切り済み</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※JR東日本 経験者採用・新卒採用の募集要項。「第二新卒の応募」は当サイトの整理です。</p>
<p className="mb-10">新卒採用のよくある質問には「2022年3月に大学を卒業していますが、職歴があります。この場合は応募できますか？」という質問があり、回答は「募集要項をご参照ください」です。募集要項の条件は卒業時期で決まり、職歴の有無には触れていません。職歴がある人が新卒採用に応募する場合は、採用事務局に確認すると確実です。</p>
<h2>地域総合職は未経験の職種にも応募できる</h2>
<p className="mb-4">経験者採用サイトの職種ページで、「地域ソリューション・駅・乗務員」の求める経験・スキルは次のように書かれています。「応募にあたって必須の経験・スキルはございません。（職種・業種未経験の方も歓迎です）」。駅での案内、車掌・運転士、運行管理などに携わる仕事です。</p>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">項目</th>
<th className="p-3 text-left min-w-[7rem]">地域総合職（経験者採用）</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">採用予定数</td><td className="p-3 text-text-secondary">年間を通じ、新卒・経験者採用を合わせて1,100名程度</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">勤務地</td><td className="p-3 text-text-secondary">青森から長野までの12県と首都圏から、第3希望まで選んで応募</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">給与の例</td><td className="p-3 text-text-secondary">年収590万円程度（27歳、都内在住、諸手当込み）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">賞与</td><td className="p-3 text-text-secondary">年2回（2025年度実績5.9か月）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">勤務時間</td><td className="p-3 text-text-secondary">実働7時間20分。夜勤・一昼夜交代勤務の職場がある</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">時間外勤務</td><td className="p-3 text-text-secondary">2025年度の平均は年間196時間程度（月あたり約16時間）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">休日</td><td className="p-3 text-text-secondary">年間120日（曜日に関わらず指定）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">有給休暇</td><td className="p-3 text-text-secondary">入社時に15日、最大20日。2025年度の平均取得は年間18日程度</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">試用期間</td><td className="p-3 text-text-secondary">6か月</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※JR東日本 経験者採用 募集要項（地域総合職）。首都圏は埼玉県・千葉県・東京都・神奈川県です。月あたりの時間外勤務は当サイトの計算。</p>
<p className="mb-10">休日は土日に固定されません。駅・乗務員の仕事では、泊まり勤務と翌日の非番を組み合わせた1週間の例が職種ページに載っています。生活のリズムが変わる点は、応募前に確認しておきたいところです。</p>
<h2>選考の日程：次は2027年6月1日入社の選考②</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">選考</th>
<th className="p-3 text-left min-w-[7rem]">書類選考の結果</th>
<th className="p-3 text-left min-w-[7rem]">入社日</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">選考①</td><td className="p-3 text-text-secondary">2026年11月上旬頃まで</td><td className="p-3 text-text-secondary">2027年4月1日</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">選考②</td><td className="p-3 text-text-secondary">2027年2月下旬頃まで</td><td className="p-3 text-text-secondary">2027年6月1日</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">選考③</td><td className="p-3 text-text-secondary">2027年6月上旬頃まで</td><td className="p-3 text-text-secondary">2027年9月1日</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">選考④</td><td className="p-3 text-text-secondary">2027年8月下旬頃まで</td><td className="p-3 text-text-secondary">2027年12月1日</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※経験者採用 募集要項（地域総合職・2026年12月24日確認）。結果の時期はいずれも予定です。エントリーの締切日は募集要項のページでは確認できなかったため、マイページで確認してください。</p>
<ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
<li><strong>適性検査Aは1人1回</strong>：地域総合職と、総合職・ジョブ型を通じて1回しか受けられません。どのコースに応募するかを決めてから受検してください。</li>
<li><strong>マイページ登録の当日は適性検査を予約できない</strong>：キャリア登録、エントリーシート、適性検査Aの3点がそろって、エントリー完了です。締切の直前に始めると間に合わないおそれがあります。</li>
<li><strong>「車両」の募集は4月入社と9月入社だけ</strong>：車両の仕事を希望する人は、選考③（2027年9月1日入社）が次の機会になります。</li>
</ul>
<h2>競争倍率と中途採用の人数</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">採用区分</th>
<th className="p-3 text-right">男性</th>
<th className="p-3 text-right">女性</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">総合職採用</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">76.5倍</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">53.7倍</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">地域総合職採用</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">9.6倍</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">6.9倍</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">経験者採用</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">17.2倍</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">9.9倍</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※厚生労働省「女性の活躍推進企業データベース」（2026年12月23日版・2026年4月時点）。直近3事業年度の平均です。</p>
<p className="mb-10">経験者採用の倍率は、地域総合職と総合職・ジョブ型を分けて公表されていません。同データベースの中途採用の実績は177人（男性143人・女性34人）です。職務経歴不問の募集でも倍率は10倍前後から17倍あるため、応募資格を満たすことと採用されやすいことは別に考える必要があります。</p>
<h2>新卒採用と経験者採用のどちらを選ぶか</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">状況</th>
<th className="p-3 text-left min-w-[7rem]">向いている窓口</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">過去3年度に卒業し、職歴がないか短い</td><td className="p-3 text-text-secondary">翌年度の新卒採用と、経験者採用の地域総合職の両方を確認する</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">過去3年度より前に卒業している</td><td className="p-3 text-text-secondary">経験者採用の地域総合職</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">不動産・データ分析・ITなどの実務経験がある</td><td className="p-3 text-text-secondary">経験者採用の総合職・ジョブ型</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">高校卒業で就職した</td><td className="p-3 text-text-secondary">経験者採用の地域総合職（高等学校卒業以上が対象）</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※当サイトの整理です。2028年4月入社の新卒採用は、確認日の時点でマイページの案内のみで、既卒の卒業時期の条件は確認できませんでした。</p>
<p className="mb-10">初任給は、新卒の地域総合職が大学卒で月295,000円（首都圏在住）または260,000円（それ以外の県）、総合職が大学卒で月310,000円（東京都在住）です。経験者採用の地域総合職は27歳の年収例だけが公表されています。同じ地域総合職でも、住む地域によって月給が変わる点に注意してください。</p>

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
          <li><Link href="/company/jr-east/" className={link}>JR東日本の平均年収と転職</Link></li>
          <li><Link href="/company/tetsudo-salary/" className={link}>鉄道業界の年収ランキング</Link></li>
          <li><Link href="/knowledge/tobu-dai2-shinsotsu/" className={link}>東武鉄道に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
          <li><Link href="/knowledge/panasonic-dai2-shinsotsu/" className={link}>パナソニックに第二新卒で入れるか</Link></li>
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
