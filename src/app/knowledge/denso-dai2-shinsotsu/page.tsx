import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/denso-dai2-shinsotsu/" },
  title: "デンソーに第二新卒で入れる？「第2新卒歓迎」の営業職は業界・職種未経験も対象・新卒採用も卒業後3年以内なら応募可【公式で確認】",
  description:
    "デンソーに第二新卒で応募できるかを公式の募集要項で確認しました。第2新卒歓迎のOEM向け営業は業界・職種未経験でも応募でき、想定年収は450万〜700万円。新卒採用は正社員経験者も条件を了承すれば対象です。選考日程と年収例も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "デンソーに第二新卒で入れる？3つの応募窓口を公式で確認",
    description: "第2新卒歓迎の営業職、新卒採用、キャリア採用の応募条件・選考日程・想定年収を公式の募集要項で確認しています。",
  },
};

const CHECKED = "2026年12月25日";
const link = "text-teal font-bold hover:underline";

const faq = [
  { q: "デンソーに第二新卒の採用枠はありますか？", a: "キャリア採用に「【第2新卒歓迎】OEM向け直納営業」という求人があります。2026年12月25日時点では第3タームを受付中で、応募期間は2027年1月5日までです。技術系には、一覧で「第2新卒歓迎」と示した求人は見当たりませんでした。" },
  { q: "正社員として働いていても、デンソーの新卒採用に応募できますか？", a: "2027年4月入社の募集要項では、2024年4月から2027年3月までに卒業（見込み）で、「正社員として就労経験のない方、または新卒者としての採用条件を了承いただける方」が対象です。正社員の経験があっても、新卒の条件で入社することを了承すれば応募資格を満たします。" },
  { q: "新卒採用で不採用だった場合、キャリア採用で不利になりますか？", a: "公式FAQでは「不利になることは一切ございません」と回答しています。再応募もでき、その場合は最新の応募書類の提出が必要です。" },
  { q: "デンソーのキャリア採用の選考はどのくらいかかりますか？", a: "書類選考、適性検査、オンライン面接2回の順に進み、エントリーからオファーまで平均1か月と案内されています。第2新卒歓迎の営業職は例外で、面接は名古屋での対面です。" },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "デンソー 新卒採用情報（募集要項）", url: "https://careers.denso.com/graduate/" },
  { label: "デンソー キャリア採用情報（募集要項・応募フロー）", url: "https://careers.denso.com/career/" },
  { label: "デンソー 採用サイト よくあるご質問", url: "https://careers.denso.com/faq/" },
  { label: "デンソー キャリア採用 ジョブサーチ", url: "https://denso-recruitment.snar.jp/index.aspx?id=9dboN7cGhc4" },
  { label: "デンソー 【第2新卒歓迎】OEM向け直納営業／第3ターム", url: "https://denso-recruitment.snar.jp/jobboard/detail.aspx?id=zkhg6zbBHA4zRK5-45pdfw" },
  { label: "デンソー 【第2新卒歓迎】OEM向け直納営業／第2ターム", url: "https://denso-recruitment.snar.jp/jobboard/detail.aspx?id=zkhg6zbBHA68OyxirPgynQ" },
  { label: "厚生労働省 女性の活躍推進企業データベース オープンデータ（2026年12月23日版）", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/opendata/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "デンソーに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">デンソーに第二新卒で入れる？「第2新卒歓迎」の営業職は業界・職種未経験も対象・新卒採用も卒業後3年以内なら応募可【公式で確認】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">1件</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">職種名に「第2新卒歓迎」とある受付中の求人</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">1月5日</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">第3タームの応募締切（2027年）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">450万〜700万円</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">同求人の想定年収</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">48%</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">2025年度のキャリア採用比率</p>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">デンソーには第二新卒でも応募できます。公式の求人サイトには<strong>「【第2新卒歓迎】OEM向け直納営業」</strong>があり、業界・職種が未経験の人も対象です。現在は第3タームの募集中で、応募期間は<strong>2027年1月5日まで</strong>、入社日は2027年4月1日です。新卒採用も、2024年4月以降に卒業した人であれば、正社員の経験があっても「新卒者としての採用条件を了承いただける方」は応募資格を満たします。</p>
          <p className="text-xs text-text-muted mt-3">デンソーの採用サイトとキャリア採用の求人サイトを2026年12月25日に確認しました。募集する職種と日程は時期によって変わります。</p>
        </div>

<h2>第二新卒が使える窓口の比較</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">窓口</th>
<th className="p-3 text-left min-w-[7rem]">応募の条件</th>
<th className="p-3 text-left min-w-[7rem]">向いている人</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">第2新卒歓迎のOEM向け直納営業</td><td className="p-3 text-text-secondary">勤務地限定なし、エクセル・パワーポイントの操作経験、普通自動車免許、2027年4月1日に入社できること</td><td className="p-3 text-text-secondary">業界・職種が未経験で営業に挑戦したい人</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">新卒採用（2027年4月入社）</td><td className="p-3 text-text-secondary">2024年4月〜2027年3月に高専専攻科・大学・大学院を卒業（見込み）。正社員の経験がないか、新卒者としての採用条件を了承できること</td><td className="p-3 text-text-secondary">卒業後3年以内で、技術系・事務系のコースから選びたい人</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">キャリア採用（職種別）</td><td className="p-3 text-text-secondary">求人ごとの応募要件を満たすこと</td><td className="p-3 text-text-secondary">前職の経験を同じ分野で活かしたい人</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※デンソー 新卒採用・キャリア採用の募集要項、キャリア採用の求人票。「向いている人」は当サイトの整理です。</p>
<p className="mb-10">新卒採用は募集コースによって専攻の条件があります。技術系は理系または文理融合の学部・学科が対象で、ITデジタルコースだけは文系からも応募できます。2027年4月入社の各コースが現在も受付中かどうかは公開ページでは確認できなかったため、マイページで確認してください。</p>
<h2>「第2新卒歓迎」の営業職の日程と条件</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">項目</th>
<th className="p-3 text-left min-w-[7rem]">第3ターム（受付中）</th>
<th className="p-3 text-left min-w-[7rem]">第2ターム（受付終了）</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">応募期間</td><td className="p-3 text-text-secondary">2026年11月10日〜2027年1月5日</td><td className="p-3 text-text-secondary">2026年10月13日〜11月9日</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">1次面接</td><td className="p-3 text-text-secondary">2027年1月16日・17日（名古屋で対面）</td><td className="p-3 text-text-secondary">2026年11月28日・29日（名古屋で対面）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">最終面接</td><td className="p-3 text-text-secondary">2027年1月23日・24日（名古屋で対面）</td><td className="p-3 text-text-secondary">2026年12月12日・13日（名古屋で対面）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">想定年収</td><td className="p-3 text-text-secondary">450万〜700万円</td><td className="p-3 text-text-secondary">450万〜700万円</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※デンソー キャリア採用の求人票（2026年12月25日確認）。1次面接の予約の締切は、第3タームが2027年1月14日12時です。</p>
<ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
<li><strong>面接の日程は個別に調整できない</strong>：求人票に「個別での日程調整が出来かねる」と書かれています。面接はすべて土日で、1次面接は先着順の予約制です。</li>
<li><strong>入社後は新入社員と同等の導入研修がある</strong>：2027年4月入社として、業界・職種未経験の人も対象にした研修が用意されています。</li>
<li><strong>勤務地は選べない</strong>：必須条件に「勤務地限定なし」があります。求人票の勤務地は、愛知（本社）・東京・宇都宮・大阪・広島です。</li>
<li><strong>英語は歓迎条件</strong>：日常会話レベル以上の英語力は、必須ではなく歓迎する条件に挙げられています。</li>
</ul>
<h2>キャリア採用の求人252件のうち「第2新卒歓迎」は1件</h2>
<p className="mb-4">キャリア採用の求人サイトに受付中として載っていた252件（セミナー2件、障がい者採用12件を含む）を当サイトで確認したところ、職種名に「第2新卒」と入る求人は、上の営業職1件だけでした。技術系の求人には、職種名や一覧の説明文に「第2新卒歓迎」と書かれたものは見当たりません。</p>
<p className="mb-10">技術系を希望する第二新卒の人には、領域ごとのオープンポジションがあります。ハードウェア（回路領域）、半導体、AI、車載ソフトウェアなどで募集しており、公式FAQでは、適したポジションが分からない場合はオープンポジションへ応募するよう案内しています。自動車業界の経験がない人の応募も「歓迎しています」との回答です。</p>
<h2>給与：年齢別の年収例と初任給</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">年齢</th>
<th className="p-3 text-right">残業代を含まない年収</th>
<th className="p-3 text-right">残業が月20時間の場合</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">26歳</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">610万円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">680万円</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">29歳</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">690万円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">770万円</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">32歳</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">790万円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">880万円</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">35歳</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">910万円</td><td className="p-3 text-right whitespace-nowrap text-text-secondary">1,000万円</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※デンソー キャリア採用 募集要項の年収例。実際の給与は経験・年齢を考慮して決まります。</p>
<p className="mb-10">第2新卒歓迎の営業職の想定年収は450万〜700万円で、26歳の年収例（残業代を含まず610万円）はこの範囲に入ります。キャリア採用の月給は29万円以上で、直近の初任給実績は大卒が月29万円、修士了が月32万円です。賞与は2025年度実績で6.3か月分でした。会社全体の平均年収は<Link href="/company/denso/" className={link}>デンソーの企業ページ</Link>に掲載しています。</p>
<h2>中途採用の人数と働き方</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem]">項目</th>
<th className="p-3 text-left min-w-[7rem]">数値</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">キャリア採用比率</td><td className="p-3 text-text-secondary">2023年度36%→2024年度46%→2025年度48%</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">中途採用の実績</td><td className="p-3 text-text-secondary">421人（男性390人・女性31人）</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">平均残業時間（正社員・月）</td><td className="p-3 text-text-secondary">20.2時間</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">年次有給休暇の取得率</td><td className="p-3 text-text-secondary">93.3%</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">採用の競争倍率（事技職・事務）</td><td className="p-3 text-text-secondary">男性15倍・女性17倍</td></tr>
<tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">採用の競争倍率（事技職・技術）</td><td className="p-3 text-text-secondary">男性3倍・女性4倍</td></tr>
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※キャリア採用比率はデンソー 募集要項、そのほかは厚生労働省「女性の活躍推進企業データベース」（2026年12月23日版・2026年3月時点）。競争倍率は2025年入社の採用活動の値です。</p>
<p className="mb-10">採用した人の約半数がキャリア採用で、中途入社は珍しくありません。一方、事務職の競争倍率は技術職の約4〜5倍です。営業職を志望する場合は、応募資格を満たすだけでなく、志望理由と前職での成果を具体的に準備する必要があります。</p>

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
          <li><Link href="/company/denso/" className={link}>デンソーの平均年収と転職</Link></li>
          <li><Link href="/knowledge/toyota-dai2-shinsotsu/" className={link}>トヨタ自動車に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/honda-dai2-shinsotsu/" className={link}>ホンダに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/murata-dai2-shinsotsu/" className={link}>村田製作所に第二新卒で入れるか</Link></li>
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
