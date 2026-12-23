import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/kikkoman-dai2-shinsotsu/" },
  title: "キッコーマンに第二新卒で入れる？新卒採用は「卒業後1年以内で就業経験のない方」まで・職歴がある人はキャリア採用【公式で確認】",
  description:
    "キッコーマンに第二新卒で応募できるかを公式の募集要項で確認しました。新卒採用は卒業後1年以内で就業経験がない人までが対象で、職歴がある人はビズリーチ経由のキャリア採用が窓口です。2025年度の中途採用21人、初任給、平均年収も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "キッコーマンに第二新卒で入れる？応募区分を公式で確認",
    description: "新卒採用の応募資格と、キャリア採用の窓口・中途採用の人数を公式資料と厚労省のデータで確認しています。",
  },
};

const CHECKED = "2026年12月23日";
const link = "text-teal font-bold hover:underline";

const faq = [
  { q: "キッコーマンに第二新卒の採用枠はありますか？", a: "2026年12月23日に確認した採用サイトに、「第二新卒」という名前の採用枠は見当たりませんでした。新卒採用の応募資格は「卒業後1年以内で就業経験のない方」までのため、正社員などで働いた経験がある人はキャリア採用の対象になります。" },
  { q: "既卒でもキッコーマンの新卒採用に応募できますか？", a: "募集要項の応募資格に「大学院（博士課程・修士課程）、大学、高等専門学校を修了・卒業後1年以内で就業経験のない方」とあり、卒業後1年以内で就業経験がなければ応募できます。卒業から1年を過ぎた人は、この条件に当てはまりません。" },
  { q: "キッコーマンのキャリア採用はどこから応募しますか？", a: "採用サイトのキャリア採用ページでは、募集ポジションはビズリーチのページに公開しているとしています。ビズリーチのページは会員登録をすると、登録内容に合うポジションがある場合にキッコーマンからスカウトが届く仕組みです。" },
  { q: "キッコーマンの中途採用は年に何人ですか？", a: "厚生労働省「女性の活躍推進企業データベース」によると、キッコーマン株式会社の2025年度の中途採用（正社員）は21人（男性12人・女性9人）です。グループのキッコーマン食品株式会社は3人です。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "キッコーマン 新卒採用情報（募集要項・新卒採用FAQ）", url: "https://www.kikkoman.com/jp/works/freshers.html" },
  { label: "キッコーマン キャリア採用情報", url: "https://www.kikkoman.com/jp/works/careers/" },
  { label: "キッコーマン カムバック採用情報（アルムナイ）", url: "https://www.kikkoman.com/jp/works/comeback/" },
  { label: "ビズリーチ キッコーマン株式会社 応募ページ（キャリア採用ページのリンク先）", url: "https://www.bizreach.jp/lp/kt_kikkoman_apl/pc/" },
  { label: "キッコーマン株式会社 有価証券報告書 第109期（2026年3月期・S100YE5V）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YE5V.pdf" },
  { label: "厚生労働省 女性の活躍推進企業データベース オープンデータ（2026年12月23日版）", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/opendata/" },
];

const th = "p-3 text-left min-w-[8rem]";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "キッコーマンに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">キッコーマンに第二新卒で入れる？新卒採用は「卒業後1年以内で就業経験のない方」まで・職歴がある人はキャリア採用【公式で確認】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "対象外", l: "就業経験がある人の新卒採用" },
              { v: "キャリア採用", l: "職歴がある人の窓口（ビズリーチ経由）" },
              { v: "21人", l: "中途採用（正社員・2025年度）" },
              { v: "約821万円", l: "平均年間給与（2026年3月期・提出会社）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">キッコーマンの新卒採用は、卒業見込みの人に加えて<strong>「卒業後1年以内で就業経験のない方」</strong>までが対象です。正社員などで働いた経験がある第二新卒の人は新卒採用の条件に当てはまらず、<strong>キャリア採用</strong>が窓口になります。キャリア採用の募集ポジションは、ビズリーチのページで公開されています。</p>
          <p className="text-xs text-text-muted mt-3">公式の採用サイト・有価証券報告書・厚生労働省のデータベースを{CHECKED}に確認しました。応募資格は年度によって変わります。</p>
        </div>

        <h2>職歴の有無で決まる応募区分</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className={`${th} rounded-tl-lg`}>状況</th>
                <th className={th}>窓口</th>
                <th className={`${th} rounded-tr-lg`}>公式の記載</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">2027年秋または2028年春に卒業見込み</td><td className="p-3 font-bold text-navy">新卒採用</td><td className="p-3 text-text-secondary">「2027年秋または2028年春に、大学院（博士課程・修士課程）、大学、高等専門学校を修了・卒業見込みの方」</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">卒業後1年以内で、就業経験がない</td><td className="p-3 font-bold text-navy">新卒採用</td><td className="p-3 text-text-secondary">「修了・卒業後1年以内で就業経験のない方」</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">就業経験がある（第二新卒を含む）</td><td className="p-3 font-bold text-navy">キャリア採用</td><td className="p-3 text-text-secondary">「組織の強化や事業に必要な専門性の充実に向けて、キャリア採用を行っています」</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">キッコーマン・キッコーマン食品の元社員</td><td className="p-3 font-bold text-navy">カムバック採用</td><td className="p-3 text-text-secondary">「募集ポジションの条件に見合う方にご連絡いたします」</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※キッコーマン 新卒採用情報の募集要項、キャリア採用情報、カムバック採用情報（{CHECKED}確認）。</p>
        <p className="mb-10">
          新卒採用の人事区分は「Cコース」で、研究・開発・生産系、エンジニアリング系、事務系、事務系スペシャリスト（経理・財務／デジタル／海外営業）を募集しています。
          分かれ目は<strong>卒業からの年数（1年以内）と、就業経験があるかどうか</strong>の2点です。就業経験の範囲（アルバイトや契約社員を含むかどうか）は募集要項に書かれていないため、当てはまるか迷う人はキッコーマン人事部の採用窓口に確認すると確実です。
        </p>

        <h2>キャリア採用はビズリーチでのスカウトから</h2>
        <p className="mb-4">
          採用サイトのキャリア採用ページでは、「現在募集しているポジションは」ビズリーチのページに公開していると案内しています（{CHECKED}確認）。
          リンク先のビズリーチのページは会員登録の画面で、「ご登録内容を拝見し、適したポジションがある場合にキッコーマン株式会社よりスカウトをお送りさせていただきます」という流れです。
          キャリア採用ページには「全ての方にキッコーマン株式会社の選考の機会をお約束するものではございません」とも書かれています。
        </p>
        <p className="mb-10">
          キャリア採用ページには、募集職種ごとの必須の経験年数は載っていません。社会人1〜2年目で応募する場合は、ポジションに合う経験があるかがスカウトの有無を左右するため、他社への応募と並行して進めるのが現実的です。
        </p>

        <h2>中途採用の人数と働き方のデータ</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className={`${th} rounded-tl-lg`}>項目</th>
                <th className="p-3 text-right">キッコーマン</th>
                <th className="p-3 text-right rounded-tr-lg">キッコーマン食品</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">中途採用（2025年度）</td><td className="p-3 text-right whitespace-nowrap">21人（男12・女9）</td><td className="p-3 text-right whitespace-nowrap">3人（男2・女1）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">月平均残業時間（2025年度）</td><td className="p-3 text-right whitespace-nowrap">13.5時間</td><td className="p-3 text-right whitespace-nowrap">13.7時間</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">有給休暇取得率（2025年度）</td><td className="p-3 text-right whitespace-nowrap">83.8%</td><td className="p-3 text-right whitespace-nowrap">82.1%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">平均継続勤務年数（正社員）</td><td className="p-3 text-right whitespace-nowrap">男17.6年・女15.3年</td><td className="p-3 text-right whitespace-nowrap">男23.8年・女20.5年</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">男性の育児休業取得率</td><td className="p-3 text-right whitespace-nowrap">100%</td><td className="p-3 text-right whitespace-nowrap">100%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「女性の活躍推進企業データベース」オープンデータ（2026年12月23日版・各社の登録は2026年7月30日更新）。キッコーマンの残業時間は他社への出向者とキッコーマン総合病院の勤務者を除く値です。</p>
        <p className="mb-10">
          キッコーマン株式会社は2009年10月に持株会社制に移行し、グループ戦略の立案と事業会社の統括管理を担っています。国内のしょうゆの製造・販売はキッコーマン食品株式会社の事業です（有価証券報告書）。2025年度の中途採用は、キッコーマンが21人、キッコーマン食品が3人です。
          中途採用の人数のうち、第二新卒にあたる年齢の人が何人いるかは公表されていません。
        </p>

        <h2>給与と勤務条件</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className={`${th} rounded-tl-lg`}>項目</th>
                <th className={`${th} rounded-tr-lg`}>内容</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">初任給（2026年度実績）</td><td className="p-3">修士了 295,000円／学部 284,000円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">勤務時間</td><td className="p-3">9:00〜17:35（実働7時間35分）。一部フレックスタイム制あり</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">年間休日</td><td className="p-3">125日（2026年度）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">平均年間給与（提出会社）</td><td className="p-3">8,210,646円・平均43.1歳・平均勤続13.4年（672人）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">平均年間給与（キッコーマン食品）</td><td className="p-3">8,417,743円・平均46.7歳・平均勤続21.8年（911人）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※初任給・勤務条件は新卒採用の募集要項、平均年間給与は有価証券報告書 第109期（2026年3月期）の「提出会社の状況」「最大人員会社の状況」（{CHECKED}確認）。キャリア採用の処遇は、確認したページに記載がありません。</p>
        <p className="mb-10">
          平均年間給与は全年代の平均で、20代の年収の目安にはなりません。キッコーマン株式会社の平均には、キッコーマン総合病院に所属する従業員も含まれています（有価証券報告書の注記）。
        </p>

        <h2>第二新卒で食品メーカーを目指すときの進め方</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>卒業から1年以内かを確認する</strong>：就業経験がなく卒業後1年以内なら、新卒採用に応募できます。採用サイトには27年卒と28年卒のエントリー窓口が別々に置かれています。</li>
          <li><strong>グループ会社の採用も見る</strong>：採用サイトには「キッコーマングループ各社の採用情報」への案内があり、応募条件は会社ごとに異なります。</li>
          <li><strong>スカウト型のサービスに経歴を登録する</strong>：キャリア採用はビズリーチでのスカウトが入口です。職務経歴は担当した業務と成果を具体的に書くと、ポジションとの適合が判断されやすくなります。</li>
          <li><strong>他社の応募区分と比べる</strong>：第二新卒の扱いは会社ごとに大きく違います。<Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>大手企業の第二新卒採用の一覧</Link>で他社の条件と比べられます。</li>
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
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>大手企業の第二新卒採用</Link></li>
          <li><Link href="/review/bizreach/" className={link}>ビズリーチの評判</Link></li>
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
