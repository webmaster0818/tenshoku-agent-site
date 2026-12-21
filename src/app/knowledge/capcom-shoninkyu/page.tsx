import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/capcom-shoninkyu/" },
  title: "カプコンの初任給は月30万円以上（学歴一律・残業代は別途支給）｜任天堂・Cygames・フロム・ソフトウェアとの内訳比較【公式で確認】",
  description:
    "カプコンの新卒初任給は基準報酬が月額30万円以上で、時間外勤務手当は別に支給されます。2025年度に23.5万円から引き上げられました。株式報酬・賞与・勤務時間と、任天堂・Cygames・フロム・ソフトウェアの初任給の内訳を公式で比較しました。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "カプコンの初任給は月30万円以上｜残業代別・ゲーム会社4社の内訳比較",
    description: "基準報酬、時間外手当の扱い、株式報酬、引き上げの経緯と、ゲーム会社4社の初任給の内訳比較を掲載しています。",
  },
};

const link = "text-teal font-bold hover:underline";

const faq = [
  {
    q: "カプコンの初任給はいくらですか？",
    a: "新卒採用の募集要項では、基準報酬が月額30万円以上と記載されています（2026年12月22日確認）。開発職・総合職とも同じで、時間外勤務手当・通勤手当などは別に支給されます。",
  },
  {
    q: "大学院卒と大学卒で初任給は違いますか？",
    a: "2025年度の引き上げを発表した資料では「大学院卒～専門学校卒まで一律」とされています。現在の募集要項にも、学歴別の金額は記載されていません。",
  },
  {
    q: "カプコンの初任給に残業代は含まれますか？",
    a: "含まれません。募集要項では、時間外勤務手当を諸手当として基準報酬とは別に記載しています。",
  },
  {
    q: "既卒でもカプコンの新卒採用に応募できますか？",
    a: "応募資格に「大学院・大学・短大・高専・専門学校の卒業者」が含まれています。就業経験がある場合の扱いは募集要項に書かれていないため、応募前に採用窓口へ確認することをおすすめします。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "カプコン 新卒採用 募集要項", url: "https://www.capcom.co.jp/recruit/guidelines/graduate/" },
  { label: "カプコン「新卒初任給引き上げのお知らせ」（2024年3月6日）", url: "https://www.capcom.co.jp/ir/news/pdf/240306d.pdf" },
  { label: "任天堂 新卒採用 募集要項", url: "https://www.nintendo.co.jp/jobs/recruit/requirements/index.html" },
  { label: "Cygames 新卒採用 募集要項", url: "https://fresh.cygames.co.jp/recruit/guideline/" },
  { label: "フロム・ソフトウェア 新卒採用 募集要項", url: "https://careers.fromsoftware.jp/jp/newgraduates.html" },
  { label: "厚生労働省 女性の活躍推進企業データベース オープンデータ", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/opendata/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "カプコンの初任給" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            カプコンの初任給は月30万円以上（学歴一律・残業代は別途支給）｜任天堂・Cygames・フロム・ソフトウェアとの内訳比較【公式で確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">30万円以上</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">新卒の基準報酬（月額・開発職と総合職で共通）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">別途支給</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">時間外勤務手当の扱い</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">+6.5万円</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">2025年度の引き上げ額（23.5万円から）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">約60万円相当</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">初年度の株式報酬140株（2026年9月末の株価）</p>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">カプコンの新卒採用の募集要項では、給与は<strong>基準報酬が月額30万円以上</strong>と記載されています。開発職・総合職とも同じ金額で、<strong>時間外勤務手当は別に支給</strong>されます。2025年度の引き上げを発表した際の資料では、大学院卒から専門学校卒まで一律とされています。固定残業代を含む会社とは内訳が異なるため、初任給は金額だけでなく残業代の扱いとあわせて比べる必要があります。</p>
          <p className="text-xs text-text-muted mt-3">カプコンの新卒採用 募集要項と報道発表資料、各社の新卒採用 募集要項を2026年12月22日に確認しました。</p>
        </div>

        <h2>カプコンの新卒の給与・待遇</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left">項目</th>
                <th className="p-3 text-left">開発職</th>
                <th className="p-3 text-left">総合職</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">基準報酬</td><td className="p-3 text-text-secondary">月額30万円以上</td><td className="p-3 text-text-secondary">月額30万円以上</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">諸手当</td><td className="p-3 text-text-secondary">時間外勤務手当、通勤手当、地域手当（東京勤務の場合）など</td><td className="p-3 text-text-secondary">同じ</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">株式報酬</td><td className="p-3 text-text-secondary">初年度より140株の権利付与（年間 約60万円相当）</td><td className="p-3 text-text-secondary">同じ</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">賞与</td><td className="p-3 text-text-secondary">年2回（夏・冬）</td><td className="p-3 text-text-secondary">年2回（初年度の夏季は寸志）と、業績に連動する変動賞与</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">勤務時間</td><td className="p-3 text-text-secondary">10:00〜18:30</td><td className="p-3 text-text-secondary">9:00〜17:30（事業管理部門・開発支援）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">勤務地</td><td className="p-3 text-text-secondary">大阪・東京</td><td className="p-3 text-text-secondary">大阪・東京、店舗運営は全国の直営アミューズメント施設</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">休日</td><td className="p-3 text-text-secondary">完全週休二日制（土日祝）</td><td className="p-3 text-text-secondary">大阪・東京は完全週休二日制（土日）と祝日。施設勤務はシフト制で年間休日数は同等</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">有給休暇</td><td className="p-3 text-text-secondary">初年度より15日</td><td className="p-3 text-text-secondary">初年度より15日</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※カプコン 新卒採用 募集要項（2028年3月までに卒業見込みの人が対象の要項）。株式報酬の金額は2026年9月末時点の株価によるもので、株価により変わります。</p>
        <p className="mb-10">応募できるのは、大学院・大学・短大・高専・専門学校の卒業者と、2028年3月までに卒業見込みの人です。学科・学部は不問で、卒業済みの人も新卒採用の応募資格に含まれています。対象職種は、開発職が企画・アーティスト・プログラマー/エンジニア・サウンド、総合職が事業管理・店舗運営・開発支援です。</p>
        <p className="mb-10">株式報酬は、職位に応じて付与株数が最大400株まで増え、株式が付与されるのは10年経過後です。毎年の現金収入として受け取れるものではないため、年収を見積もるときは月給・賞与とは分けて考える必要があります。</p>
        <h2>初任給が30万円になった経緯</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left">時期</th>
                <th className="p-3 text-left">初任給（月額基本給）</th>
                <th className="p-3 text-left">内容</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">2024年度まで</td><td className="p-3 text-text-secondary">23.5万円</td><td className="p-3 text-text-secondary">改定前の金額</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">2025年度から</td><td className="p-3 text-text-secondary">30万円</td><td className="p-3 text-text-secondary">6.5万円（約28%）の引き上げ。大学院卒から専門学校卒まで一律</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">2026年12月時点</td><td className="p-3 text-text-secondary">30万円以上</td><td className="p-3 text-text-secondary">新卒採用の募集要項に「基準報酬：月額 30万円以上」と記載</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※カプコン「新卒初任給引き上げのお知らせ」（2024年3月6日）と新卒採用 募集要項。引き上げ率は当サイト計算。</p>
        <p className="mb-10">カプコンは同じ発表の中で、引き上げの目的を「優秀な人材を獲得し、人的資本への投資をさらに推し進め」るためと説明しています。在籍する正社員にも特別一時金を支給し、2024年度は平均5%を超える昇給を予定するとしていました。</p>
        <p className="mb-10">全社員の平均年間給与は約985万円、平均年齢は38.1歳です（2026年3月期・提出会社）。新卒1年目の年収とは大きく異なります。詳しくは<Link href="/company/capcom/" className={link}>カプコンへの転職ガイド</Link>に掲載しています。</p>
        <h2>ゲーム会社4社の初任給の内訳</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left">会社</th>
                <th className="p-3 text-left">大学卒の初任給（月額）</th>
                <th className="p-3 text-left">残業代の扱い</th>
                <th className="p-3 text-left">学歴による差</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">カプコン</td><td className="p-3 text-text-secondary">30万円以上</td><td className="p-3 text-text-secondary">別途支給</td><td className="p-3 text-text-secondary">なし（2025年度改定時の発表）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">任天堂</td><td className="p-3 text-text-secondary">306,300円（2026年4月実績）</td><td className="p-3 text-text-secondary">時間外手当は実際の残業時間に応じて支給</td><td className="p-3 text-text-secondary">あり（修士317,100円・専門など293,000円）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">Cygames</td><td className="p-3 text-text-secondary">310,500円</td><td className="p-3 text-text-secondary">月45時間分の時間外と月20時間分の深夜割増を含む</td><td className="p-3 text-text-secondary">あり（修士335,500円・博士373,000円）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">フロム・ソフトウェア</td><td className="p-3 text-text-secondary">300,000円</td><td className="p-3 text-text-secondary">定額残業代13,000円と住宅手当30,000円を含む</td><td className="p-3 text-text-secondary">募集要項に「大卒・短大卒・専門卒・全職種共通」と記載</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※各社の新卒採用 募集要項（2026年12月22日確認）。Cygamesの金額は研究職を除く職種の値です。会社ごとに含まれる手当が異なるため、金額の順位は付けていません。</p>
        <p className="mb-10">4社の大学卒の初任給は30万円台前半に集まっていますが、内訳は異なります。Cygamesの310,500円は固定の時間外手当を含む金額で、フロム・ソフトウェアの300,000円から住宅手当と定額残業代を除くと257,000円です（当サイト計算）。カプコンは時間外勤務手当が別に支給されるため、残業をした月は基準報酬に上乗せされます。</p>
        <p className="mb-10">カプコンの正社員の平均残業時間は月11.9時間です（厚生労働省「女性の活躍推進企業データベース」・2026年3月時点）。各社の年収の水準は<Link href="/company/game-salary/" className={link}>ゲーム会社の年収ランキング</Link>で比較しています。</p>
        <h2>初任給を比べるときの確認点</h2>
        <div className="space-y-4 mb-10">
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-navy mb-2">固定残業代の時間数</h3>
            <p className="text-sm text-text-secondary leading-relaxed">固定残業代を含む場合は、その時間数を超えた分だけが追加で支給されます。含まれる時間数と金額を募集要項で確認してください。</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-navy mb-2">住宅手当・地域手当の条件</h3>
            <p className="text-sm text-text-secondary leading-relaxed">住宅手当を初任給に含めて表示する会社もあります。カプコンの地域手当は東京勤務の場合が対象です。</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-navy mb-2">賞与の初年度の扱い</h3>
            <p className="text-sm text-text-secondary leading-relaxed">カプコンの総合職は、初年度の夏季賞与が寸志支給と明記されています。入社1年目の年収は、2年目以降の賞与の水準とは分けて見積もる必要があります。</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-navy mb-2">中途採用の給与は別</h3>
            <p className="text-sm text-text-secondary leading-relaxed">初任給は新卒採用の金額です。経験者採用の給与は募集職種ごとに異なるため、求人票の記載を確認してください。</p>
          </div>
        </div>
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
          <li><Link href="/company/capcom/" className={link}>カプコンへの転職ガイド（年収・選考）</Link></li>
          <li><Link href="/company/game-salary/" className={link}>ゲーム会社の年収ランキング</Link></li>
          <li><Link href="/knowledge/cygames-dai2-shinsotsu/" className={link}>Cygamesに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/nintendo-dai2-shinsotsu/" className={link}>任天堂に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/gesshu-30man-tedori/" className={link}>月収30万円の手取り</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも2026年12月22日に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
