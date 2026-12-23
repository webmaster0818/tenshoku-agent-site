import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/nomura-dai2-shinsotsu/" },
  title: "野村證券に第二新卒で入れる？「新卒入社し3年以内の方」が対象の第二新卒採用あり・業界業種不問【公式の募集要項で確認】",
  description:
    "野村證券の第二新卒採用を公式の募集要項で確認しました。応募資格は新卒入社して3年以内で業界業種不問、配属はウェルス・マネジメント課の予定で、新卒入社と同じ研修を受けられます。選考の流れ（応募から内定まで3〜4週間）、新卒採用との違い、中途採用の人数も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "野村證券に第二新卒で入れる？第二新卒採用の応募資格を公式で確認",
    description: "第二新卒採用の応募資格・選考の流れ・研修と、新卒採用との違いを公式の採用サイトで確認しています。",
  },
};

const CHECKED = "2026年12月23日";
const link = "text-teal font-bold hover:underline";

const faq = [
  { q: "野村證券に第二新卒の採用枠はありますか？", a: "あります。採用サイトに「第二新卒採用情報」のページがあり、応募資格は「新卒入社し3年以内の方（業界業種不問）」で、国内外の四年制大学卒業または大学院修了の人が対象です（2026年12月23日確認）。" },
  { q: "金融の知識がなくても応募できますか？", a: "第二新卒採用のページでは「まだあなたに金融知識やコンサルティング、各業界に対する深い知識がなくてもまったく問題ありません」としています。入社時には約1か月の集合研修があり、新卒採用で入社した人と同様の研修が用意されています。" },
  { q: "過去に新卒採用で不合格だった人も応募できますか？", a: "募集要項に「過去、新卒採用・キャリア採用にてエントリー実績のある方の応募も可」と書かれています。" },
  { q: "第二新卒採用の入社日はいつですか？", a: "2026年12月23日に確認した募集要項では、入社日は2027年4月1日です。応募から内定までは3〜4週間ほどとされています。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "野村證券 第二新卒採用情報（ウェルス・マネジメント部門・募集要項・選考の流れ）", url: "https://www.nomura-recruit.jp/career_second/" },
  { label: "野村證券 新卒採用募集要項", url: "https://www.nomura-recruit.jp/newgraduate/requirements/" },
  { label: "野村證券 キャリア採用 募集要項", url: "https://www.nomura-recruit.jp/career/requirements/" },
  { label: "厚生労働省 女性の活躍推進企業データベース オープンデータ（2026年12月23日版）", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/opendata/" },
];

const th = "p-3 text-left min-w-[8rem]";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "野村證券に第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">野村證券に第二新卒で入れる？「新卒入社し3年以内の方」が対象の第二新卒採用あり・業界業種不問【公式の募集要項で確認】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "3年以内", l: "第二新卒採用の対象（新卒入社からの年数）" },
              { v: "業界業種不問", l: "前職の業界の条件" },
              { v: "3〜4週間", l: "応募から内定まで" },
              { v: "380人", l: "中途採用（全職種・2025年度）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">野村證券には<strong>第二新卒採用</strong>があり、応募資格は<strong>「新卒入社し3年以内の方（業界業種不問）」</strong>です。募集しているのはウェルス・マネジメント部門で、入社後はウェルス・マネジメント課に配属される予定です。第二新卒採用で入社した人には、新卒採用で入社した人と同様の研修が用意されています。</p>
          <p className="text-xs text-text-muted mt-3">野村證券の採用サイト（第二新卒採用情報・新卒採用募集要項）と厚生労働省のデータベースを{CHECKED}に確認しました。募集内容は「掲載時点の情報であり、変更になる可能性があります」とされています。</p>
        </div>

        <h2>第二新卒採用の募集要項</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className={`${th} rounded-tl-lg`}>項目</th>
                <th className={`${th} rounded-tr-lg`}>募集要項の記載</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">応募資格</td><td className="p-3">新卒入社し3年以内の方（業界業種不問）。国内外の四年制大学卒業、または大学院修了の方（全学部・全学科・国籍不問）。四年制大学と同等の資格を取得済みの方も応募可能</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">求める姿勢</td><td className="p-3">新入社員と一緒に共通研修に参加すること等、一からウェルス・マネジメントビジネスを身に着けていきたいという気概</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">過去の応募</td><td className="p-3">新卒採用・キャリア採用でエントリー実績のある方の応募も可</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">職種</td><td className="p-3">総合職（正社員）。「総合職」（国内・海外の転居を伴う異動あり）と「総合職（エリア型）」（原則、転居を伴う異動なし）。転換制度あり・コーポレートタイトルの上限の差なし</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">入社日</td><td className="p-3">2027年4月1日</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">給与</td><td className="p-3">初任給は当社規定による。月例給は年1回水準を決定、賞与等は年1回</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">勤務地</td><td className="p-3">本店、各支店</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">勤務時間</td><td className="p-3">8時40分〜17時10分（所定労働時間7時間30分、休憩60分）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※野村證券 第二新卒採用情報 募集要項（{CHECKED}確認）。</p>
        <p className="mb-10">
          対象は「新卒入社し3年以内」で、卒業からの年数ではなく<strong>新卒で入社してからの年数</strong>で区切られています。前職の業界や業種は問われません。
          給与は「当社規定による」とされ、第二新卒採用の初任給の金額は募集要項に書かれていません。新卒採用（2027卒・ウェルス・マネジメントコース）の初任給は月例給与300,000円です。
        </p>

        <h2>選考の流れと入社後の研修</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className={`${th} rounded-tl-lg`}>段階</th>
                <th className={`${th} rounded-tr-lg`}>内容</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">1. 書類選考</td><td className="p-3">エントリーボタンから登録情報を送る（株式会社ステラス提供の「キャリア採用エントリー」を利用）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">2. 部門面接</td><td className="p-3">ウェルス・マネジメント部門との面接（複数回）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">3. 人事面接・適性検査</td><td className="p-3">Web適性検査と人事部門との面接（複数回）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">4. 内定</td><td className="p-3">応募から内定まで3〜4週間ほど。入社後の配属はウェルス・マネジメント課を予定</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※野村證券 第二新卒採用情報 選考の流れ・入社後のサポート（{CHECKED}確認）。</p>
        <p className="mb-10">
          入社時には約1か月の集合研修があり、ウェルス・マネジメントパートナーとして求められるヒューマンスキルや証券ビジネスの基礎知識を学びます。部店に配属された後は、インストラクターによるOJTと、カリキュラムに沿った研修・勉強会で育成すると案内されています。
          採用ページでは「金融知識やコンサルティング、各業界に対する深い知識がなくてもまったく問題ありません」としており、金融業界以外からの応募を想定した募集です。
        </p>

        <h2>新卒採用・キャリア採用との違い</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className={`${th} rounded-tl-lg`}>区分</th>
                <th className={th}>対象</th>
                <th className={`${th} rounded-tr-lg`}>配属・募集の範囲</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">新卒採用（2027卒）</td><td className="p-3">2027年9月末までに四年制大学卒業見込・大学院修了見込。「既卒の方もご応募が可能です」</td><td className="p-3">ウェルス・マネジメント、インベストメント・バンキング、グローバル・マーケッツ、IT・デジタルなど（確認時点で全コース受付終了）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">第二新卒採用</td><td className="p-3">新卒入社し3年以内（業界業種不問）</td><td className="p-3">ウェルス・マネジメント部門（ウェルス・マネジメント課の予定）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">キャリア採用</td><td className="p-3">職種ごとの募集要項による</td><td className="p-3">部門・職種ごとの募集</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※野村證券 新卒採用募集要項・第二新卒採用情報・キャリア採用ページ（{CHECKED}確認）。</p>
        <p className="mb-10">
          新卒採用の募集要項は既卒の応募を認めていますが、就業経験の扱いは書かれていません。社会人経験がある人向けには第二新卒採用が別に用意されており、ウェルス・マネジメント以外の部門（投資銀行・マーケッツなど）を希望する場合は、キャリア採用の職種別の募集を確認することになります。
        </p>

        <h2>中途採用の人数と働き方のデータ</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className={`${th} rounded-tl-lg`}>項目</th>
                <th className="p-3 text-right rounded-tr-lg">野村證券</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">中途採用（全職種・2025年度）</td><td className="p-3 text-right whitespace-nowrap">380人（男188・女192）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">月平均残業時間（2025年度）</td><td className="p-3 text-right whitespace-nowrap">13.8時間</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">平均継続勤務年数</td><td className="p-3 text-right whitespace-nowrap">男14.3年・女15.9年</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「女性の活躍推進企業データベース」オープンデータ（2026年12月23日版・データ集計時点 2026年3月）。残業時間は総合職・嘱託社員の総計です。</p>
        <p className="mb-10">
          中途採用は全職種で年380人です。このうち第二新卒採用で入社した人数は公表されていません。
          野村證券は有価証券報告書の提出会社ではないため、平均年間給与は公表されていません。持株会社の野村ホールディングスの平均年間給与は<Link href="/company/nomura/" className={link}>野村ホールディングスへの転職</Link>に掲載しています（持株会社の従業員が対象で、野村證券の社員の平均ではありません）。
        </p>

        <h2>第二新卒で証券会社を目指すときの進め方</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>新卒入社からの年数を確認する</strong>：対象は新卒入社して3年以内です。「3年以内」を応募時点と入社日（2027年4月1日）のどちらで数えるかは募集要項に書かれていないため、境目に近い人は採用窓口に確認すると確実です。</li>
          <li><strong>銀行の第二新卒採用と比べる</strong>：三井住友銀行には「国内法人取引関連業務（第二新卒・ポテンシャル採用）」の求人があります。<Link href="/knowledge/smbc-dai2-shinsotsu/" className={link}>三井住友銀行に第二新卒で入れるか</Link>で条件を比べられます。</li>
          <li><strong>他社の第二新卒採用も見る</strong>：<Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>大手企業の第二新卒採用の一覧</Link>に、各社の応募区分をまとめています。</li>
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
          <li><Link href="/company/nomura/" className={link}>野村ホールディングスへの転職</Link></li>
          <li><Link href="/knowledge/smbc-dai2-shinsotsu/" className={link}>三井住友銀行に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>大手企業の第二新卒採用</Link></li>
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
