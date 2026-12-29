import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/itochu-dai2-shinsotsu/" },
  title: "伊藤忠商事に第二新卒で入れる？正社員の職歴があると新卒採用は対象外・キャリア採用は登録制【公式で確認】",
  description:
    "伊藤忠商事に第二新卒で応募できるかを公式の募集要項で確認しました。2028年度新卒採用は「正社員としての職歴がないこと」が条件で、職歴がある人はキャリア登録が窓口です。キャリア採用の人数（2025年度26人）と比率、初任給、平均年収も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "伊藤忠商事に第二新卒で入れる？応募区分を公式で確認",
    description: "新卒採用の応募要件と、キャリア採用の人数の推移を公式資料で確認しています。",
  },
};

const CHECKED = "2026年12月23日";
const link = "text-teal font-bold hover:underline";
// 伊藤忠商事 ESGデータ「男女別採用人数とキャリア採用比率」（単体・各年4月1日〜3月31日）
const HIRES = [
  { y: "2021年度", n: 116, c: 2, r: 2 },
  { y: "2022年度", n: 107, c: 14, r: 12 },
  { y: "2023年度", n: 135, c: 24, r: 15 },
  { y: "2024年度", n: 155, c: 27, r: 15 },
  { y: "2025年度", n: 153, c: 26, r: 15 },
];
const faq = [
  { q: "伊藤忠商事に第二新卒の採用枠はありますか？", a: "2026年12月23日に確認した採用サイトの募集要項・よくある質問に、「第二新卒」という名前の採用枠は見当たりませんでした。正社員としての職歴がある人は新卒採用の応募要件を満たさないため、キャリア採用の登録が窓口になります。" },
  { q: "既卒でも伊藤忠商事の新卒採用に応募できますか？", a: "2028年度新卒採用の応募要件は「2028年7月までに四年制大学又は大学院を卒業又は卒業見込みであること」で、卒業済みの人も含まれる書き方です。あわせて「正社員としての職歴がないこと」が条件です。卒業後の年数の上限は記載されていないため、該当する人は採用担当の窓口に確認すると確実です。" },
  { q: "契約社員やアルバイトの経験がある場合はどうなりますか？", a: "募集要項の条件は「正社員としての職歴がないこと」で、契約社員・派遣社員・アルバイトの職歴については記載がありません。応募できるかどうかは、人事・総務部の採用窓口に確認してください。" },
  { q: "伊藤忠商事のキャリア採用は年に何人ですか？", a: "公式のESGデータでは、2025年度（2025年4月〜2026年3月）のキャリア採用は26人（男性20人・女性6人）で、新卒を含む採用全体の15%です。2023年度は24人、2024年度は27人でした。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  {
    "label": "伊藤忠商事 新卒採用 募集要項（2028年度・応募要件・処遇・採用実績）",
    "url": "https://career.itochu.co.jp/student/information/index.html"
  },
  {
    "label": "伊藤忠商事 新卒採用 よくある質問",
    "url": "https://career.itochu.co.jp/student/information/faq.html"
  },
  {
    "label": "伊藤忠商事 キャリア登録ページ（採用サイトの「キャリア採用」のリンク先）",
    "url": "https://career-user.blm.co.jp/registration/itochu"
  },
  {
    "label": "伊藤忠商事 ESGデータ（男女別採用人数とキャリア採用比率）",
    "url": "https://www.itochu.co.jp/ja/csr/data/index.html"
  }
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "伊藤忠商事に第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">伊藤忠商事に第二新卒で入れる？正社員の職歴があると新卒採用は対象外・キャリア採用は登録制【公式で確認】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
{ v: "対象外", l: "正社員の職歴がある人の新卒採用（2028年度）" },
{ v: "キャリア登録", l: "正社員の職歴がある人の窓口" },
{ v: "26人", l: "キャリア採用の人数（2025年度）" },
{ v: "15%", l: "キャリア採用比率（2025年度）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">伊藤忠商事の新卒採用は<strong>「正社員としての職歴がないこと」が応募要件</strong>のため、正社員として働いた経験がある第二新卒の人は応募できません。職歴がある人の窓口は<strong>キャリア登録</strong>で、経験に合うポジションがあるときに連絡を受け取る仕組みです。</p>
          <p className="text-xs text-text-muted mt-3">公式の募集要項・キャリア登録ページ・ESGデータを{CHECKED}に確認しました。応募要件は年度によって変わります。</p>
        </div>
<h2>職歴の有無で決まる応募区分</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[8rem] rounded-tl-lg">状況</th>
<th className="p-3 text-left min-w-[8rem]">窓口</th>
<th className="p-3 text-left min-w-[8rem] rounded-tr-lg">公式の記載</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3">卒業済みで、正社員の職歴がない</td><td className="p-3 font-bold text-navy">新卒採用</td><td className="p-3 text-text-secondary">「2028年7月までに四年制大学又は大学院を卒業又は卒業見込みであること」「正社員としての職歴がないこと」</td></tr>
<tr className="border-b border-gray-100"><td className="p-3">正社員の職歴がある（第二新卒を含む）</td><td className="p-3 font-bold text-navy">キャリア登録</td><td className="p-3 text-text-secondary">「ご経験を活かせるポジションやイベントがある際に、連絡を受け取ることができます」</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※伊藤忠商事 2028年度新卒採用 募集要項、キャリア登録ページ（{CHECKED}確認）。</p>
<p className="mb-10">
新卒採用には「総合職」と「ビジネスエキスパート職（BX職）」があり、職歴の条件はどちらも同じです。両職種の併願はできません。
このほかに「当社の現役役員・社員の子女・兄弟姉妹でないこと」という要件もあります。在学中か卒業済みかではなく、<strong>正社員として働いた経験があるかどうか</strong>が分かれ目です。
</p>
<h2>キャリア採用は求人への応募ではなく登録から始まる</h2>
<p className="mb-10">
採用サイトの「キャリア採用」のリンク先は、経歴を登録するページです（{CHECKED}確認）。登録した人のうち、経験を活かせるポジションやイベントがあるときに連絡が届く仕組みで、このページに募集職種や必須の経験年数の一覧はありません。
登録では、学歴、直近の在籍企業と在籍期間、直近の職種・雇用形態・年収、経験社数、英語力、職務経歴などの入力が必須です。英語力の選択肢には「無し」もあります。
登録に必要な経験年数の記載はありませんが、連絡が来るかどうかは募集ポジションとの適合によるため、社会人1〜2年目で登録だけを頼りにするのは避け、他社への応募と並行することをおすすめします。
</p>
<h2>新卒採用とキャリア採用の人数の推移</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[8rem] rounded-tl-lg">年度</th>
<th className="p-3 text-right">新卒採用</th>
<th className="p-3 text-right">キャリア採用</th>
<th className="p-3 text-right rounded-tr-lg">キャリア採用比率</th>
</tr>
</thead>
<tbody>
{HIRES.map((x) => (
<tr key={x.y} className="border-b border-gray-100">
<td className="p-3">{x.y}</td>
<td className="p-3 text-right whitespace-nowrap">{x.n}人</td>
<td className="p-3 text-right whitespace-nowrap">{x.c}人</td>
<td className="p-3 text-right whitespace-nowrap">{x.r}%</td>
</tr>
))}
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※伊藤忠商事 ESGデータ（{CHECKED}確認）。各年4月1日〜3月31日の採用人数です。</p>
<p className="mb-10">
キャリア採用は2021年度の2人から増え、2023年度以降は年24〜27人です。ただし採用全体に占める比率は15%で、新卒採用が中心の状況は変わっていません。このうち第二新卒にあたる年齢の人が何人いるかは公表されていません。
新卒採用の実績は、総合職が2024年度134人・2025年度129人・2026年度127人、BX職が21人・24人・23人です。2028年度の採用人数は、総合職が120名程度、BX職が20名程度とされています。
</p>
<h2>給与と勤務条件</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[8rem] rounded-tl-lg">項目</th>
<th className="p-3 text-left min-w-[8rem]">総合職</th>
<th className="p-3 text-left min-w-[8rem] rounded-tr-lg">BX職</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3">初任給（大卒）</td><td className="p-3">360,000円（試用期間中340,000円）</td><td className="p-3">265,834円（試用期間中250,000円）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3">初任給（院卒）</td><td className="p-3">400,000円（試用期間中375,000円）</td><td className="p-3">265,834円（試用期間中250,000円）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3">試用期間</td><td className="p-3">3か月</td><td className="p-3">3か月</td></tr>
<tr className="border-b border-gray-100"><td className="p-3">勤務地</td><td className="p-3">入社時は東京・横浜を予定。その後は国内・海外全域</td><td className="p-3">東京・横浜</td></tr>
<tr className="border-b border-gray-100"><td className="p-3">勤務時間</td><td className="p-3" colSpan={2}>朝型フレックスタイム制度（コアタイム9時〜15時・標準勤務時間7時間15分）</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※2028年度新卒採用の募集要項（{CHECKED}確認）。キャリア採用の処遇は、確認したページに記載がありません。</p>
<p className="mb-10">
有価証券報告書（2026年3月期）の平均年間給与は約1,991万円、平均年齢は42.0歳です。全年代の平均のため、20代の年収の目安にはなりません。推移と算定対象は<Link href="/company/itochu/" className={link}>伊藤忠商事への転職</Link>に掲載しています。
</p>
<h2>第二新卒で総合商社を目指すときの進め方</h2>
<ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
<li><strong>各社の応募区分を比べる</strong>：三菱商事には総合職の第二新卒採用があり、丸紅は就業経験があればキャリア採用の対象です。詳細は<Link href="/knowledge/mitsubishi-corp-dai2-shinsotsu/" className={link}>三菱商事</Link>、<Link href="/knowledge/marubeni-dai2-shinsotsu/" className={link}>丸紅</Link>、<Link href="/knowledge/mitsui-bussan-dai2-shinsotsu/" className={link}>三井物産</Link>の各ページで確認できます。</li>
<li><strong>グループ会社の採用も見る</strong>：採用サイトには「伊藤忠グループ採用」への案内があります。応募条件は会社ごとに異なります。</li>
<li><strong>登録内容を具体的に書く</strong>：キャリア登録では職務経歴の記載が必須で、職務経歴書（PDF・1MB未満）をアップロードできます。担当した取引や数字を具体的に書くと、経験が伝わりやすくなります。</li>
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
<li><Link href="/company/itochu/" className={link}>伊藤忠商事への転職は難しい？平均年収・中途採用</Link></li>
<li><Link href="/knowledge/sogo-shosha-tenshoku-muzukashii/" className={link}>総合商社への転職は難しいか（6社のキャリア採用人数）</Link></li>
          <li><Link href="/company/shosha-salary/" className={link}>総合商社の年収比較</Link></li>
<li><Link href="/knowledge/mitsubishi-corp-dai2-shinsotsu/" className={link}>三菱商事に第二新卒で入れるか</Link></li>
<li><Link href="/knowledge/marubeni-dai2-shinsotsu/" className={link}>丸紅に第二新卒で入れるか</Link></li>
<li><Link href="/knowledge/mitsui-bussan-dai2-shinsotsu/" className={link}>三井物産に第二新卒で入れるか</Link></li>
<li><Link href="/type/second-new-grad/" className={link}>第二新卒向けの転職エージェント</Link></li>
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
