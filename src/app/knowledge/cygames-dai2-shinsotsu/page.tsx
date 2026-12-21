import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/cygames-dai2-shinsotsu/" },
  title: "Cygames（サイゲームス）に第二新卒で入れる？対象は2023年3月〜2025年3月卒で初めての転職の人・専用求人7件の条件【公式で確認】",
  description:
    "Cygamesは第二新卒の専用求人を公開しています。対象は2023年3月〜2025年3月に大学・大学院を卒業し、社会人経験があり、今回が初めての転職となる人です。専用求人7件の応募条件・年収例、新卒採用との違いを公式採用サイトで確認しました。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "Cygames（サイゲームス）に第二新卒で入れる？対象の卒業年と専用求人7件の条件",
    description: "第二新卒の対象条件、専用求人7件の必須条件、新卒採用との分かれ目、年収例と残業時間を掲載しています。",
  },
};

const link = "text-teal font-bold hover:underline";

const faq = [
  {
    q: "Cygamesに第二新卒の採用枠はありますか？",
    a: "あります。2026年12月22日時点で、キャリア採用サイトに第二新卒の専用求人が7件（東京5件・大阪2件）掲載されています。対象は2023年3月から2025年3月までに大学・大学院を卒業・修了した人で、今回が初めての転職であることが条件です。",
  },
  {
    q: "ゲーム業界が未経験でも応募できますか？",
    a: "応募できます。第二新卒の案内ページで「ゲーム業界での経験は不問」とされています。ただし労務担当は、労務の実務経験が1年以上必要です。",
  },
  {
    q: "転職が2回目の場合は第二新卒で応募できますか？",
    a: "応募条件に当てはまりません。7件すべてに「今回初めての転職となる方（インターン・アルバイトは除く）」とあります。キャリア採用の通常の求人から探すことになります。",
  },
  {
    q: "佐賀の拠点に第二新卒の求人はありますか？",
    a: "確認時点では、佐賀を勤務地とする第二新卒の専用求人はありません。キャリア採用の求人では、佐賀の区分に5件が掲載されています。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "Cygames 第二新卒の案内ページ（対象条件・求人の一覧・社員インタビュー）", url: "https://recruit.cygames.co.jp/pickup/2555/" },
  { label: "Cygames キャリア採用 募集職種一覧", url: "https://recruit.cygames.co.jp/career" },
  { label: "Cygames キャリア採用 FAQ（残業・中途入社の割合・再応募）", url: "https://recruit.cygames.co.jp/faq" },
  { label: "Cygames 新卒採用 FAQ（既卒・就業経験がある場合）", url: "https://fresh.cygames.co.jp/recruit/faq/" },
  { label: "Cygames 新卒採用 募集要項（給与・平均年間給与）", url: "https://fresh.cygames.co.jp/recruit/guideline/" },
  { label: "Cygames 求人 第二新卒／オープンポジション／東京", url: "https://hrmos.co/pages/cygames/jobs/0000112" },
  { label: "Cygames 求人 第二新卒／労務担当／東京", url: "https://hrmos.co/pages/cygames/jobs/2196517413571989547" },
  { label: "Cygames 求人 第二新卒／技術職／大阪", url: "https://hrmos.co/pages/cygames/jobs/1707253965739917318" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "Cygamesに第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            Cygames（サイゲームス）に第二新卒で入れる？対象は2023年3月〜2025年3月卒で初めての転職の人・専用求人7件の条件【公式で確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">7件</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">第二新卒の専用求人（掲載中の177件のうち）</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">2023年3月〜2025年3月</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">対象となる大学・大学院の卒業時期</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">初めての転職</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">専用求人7件すべてに共通する条件</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-lg font-extrabold text-teal">75%</p>
              <p className="text-[11px] text-text-muted mt-1 leading-relaxed">中途入社社員の割合（直近3事業年度）</p>
            </div>
          </div>
          <p className="text-text-secondary leading-relaxed">Cygames（サイゲームス）には<strong>第二新卒の専用求人があり、ゲーム業界の経験がなくても応募できます</strong>。対象は、2023年3月から2025年3月までに大学・大学院を卒業・修了し、社会人経験があり、<strong>今回が初めての転職となる人</strong>です。確認時点の専用求人は東京5件・大阪2件の計7件で、このうち労務担当だけは1年以上の実務経験が必須です。</p>
          <p className="text-xs text-text-muted mt-3">Cygamesのキャリア採用サイト・新卒採用サイトと求人7件の詳細ページを2026年12月22日に確認しました。対象の卒業年と求人は変わることがあります。</p>
        </div>

        <h2>第二新卒の専用求人7件の条件</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left">求人</th>
                <th className="p-3 text-left">勤務地</th>
                <th className="p-3 text-left">共通条件以外の主な必須条件</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">オープンポジション</td><td className="p-3 text-text-secondary">東京</td><td className="p-3 text-text-secondary">なし（面接で希望と適性に合うポジションを案内）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">技術職</td><td className="p-3 text-text-secondary">東京</td><td className="p-3 text-text-secondary">なし</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">ゲームプランナー</td><td className="p-3 text-text-secondary">東京</td><td className="p-3 text-text-secondary">「ゲームプランナー」として活躍する熱意</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">デザイナー（アートディレクター・ジェネラリスト候補）</td><td className="p-3 text-text-secondary">東京</td><td className="p-3 text-text-secondary">2D・3D・UIなど幅広い領域への関心と基本的な知識、調整・交渉ができる力など</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">労務担当</td><td className="p-3 text-text-secondary">東京</td><td className="p-3 text-text-secondary">民間企業の労務、または社労士事務所での実務経験1年以上</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">総合職（未経験可）</td><td className="p-3 text-text-secondary">大阪</td><td className="p-3 text-text-secondary">なし</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">技術職（未経験可）</td><td className="p-3 text-text-secondary">大阪</td><td className="p-3 text-text-secondary">なし</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※7件に共通する必須条件は「2023年3月から2025年3月までに大学または大学院（博士課程含む）卒業/修了した方」「今回初めての転職となる方（インターン・アルバイトは除く）」です。労務担当を除く6件は「社会人経験がある方」も必須条件に挙げています。</p>
        <p className="mb-10">求人名に「未経験可」と書かれているのは大阪の2件ですが、第二新卒の案内ページでは「ゲーム業界での経験は不問」とされています。東京の技術職も、必須条件に開発経験の年数は書かれていません。一方、大阪の技術職では、プログラミング言語でゲームやシステムを制作・リリースした経験や、チームでモノづくりを行った経験が歓迎条件になっています。</p>
        <p className="mb-10">卒業区分として書かれているのは大学と大学院です。短大・専門学校・高専の卒業者や、すでに転職を経験した人は、第二新卒の条件に当てはまりません。この場合は、キャリア採用の通常の求人から、応募条件に合うものを探すことになります。</p>
        <h2>新卒採用・第二新卒・キャリア採用の分かれ目</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left">現在の状況</th>
                <th className="p-3 text-left">応募区分</th>
                <th className="p-3 text-left">公式の記載（要約）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">既卒で就業経験がない</td><td className="p-3 text-text-secondary">新卒採用</td><td className="p-3 text-text-secondary">「既卒の方でも就業経験がなければご応募いただけます」</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">就業経験があり、在学中または卒業直後</td><td className="p-3 text-text-secondary">新卒採用（個別に相談）</td><td className="p-3 text-text-secondary">新卒採用の対象とする場合がある</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">2023年3月〜2025年3月に大学・大学院を卒業し、転職は初めて</td><td className="p-3 text-text-secondary">第二新卒</td><td className="p-3 text-text-secondary">専用求人7件</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">上記以外で就業経験がある</td><td className="p-3 text-text-secondary">キャリア採用</td><td className="p-3 text-text-secondary">異業種からも応募可。求人ごとの求める能力と合うかで選考</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※Cygames 新卒採用サイトのFAQ、第二新卒の案内ページ、キャリア採用サイトのFAQから当サイトが整理。</p>
        <p className="mb-10">新卒採用のFAQでは、応募時に在職中の場合は中途採用に応募するよう案内しています。2026年3月に卒業して働いている人は、第二新卒の対象時期にも入っていないため、新卒採用の窓口に相談するか、対象時期の更新を待つことになります。</p>
        <h2>給与と残業時間</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left">項目</th>
                <th className="p-3 text-left">第二新卒の求人</th>
                <th className="p-3 text-left">新卒採用（2028年度・大学卒）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">給与の決め方</td><td className="p-3 text-text-secondary">経験・能力を考慮して決定</td><td className="p-3 text-text-secondary">基本年俸3,726,000円（月310,500円）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">年収例・年間支給の目安</td><td className="p-3 text-text-secondary">28歳600万円／31歳650万円／39歳800万円</td><td className="p-3 text-text-secondary">460〜490万円（過去のインセンティブ実績を含む）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">時間外手当</td><td className="p-3 text-text-secondary">年俸に所定の時間外・深夜勤務手当を含む</td><td className="p-3 text-text-secondary">月45時間分の時間外、月20時間分の深夜割増を含む</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">就業時間</td><td className="p-3 text-text-secondary">10:00〜19:00（休憩60分）</td><td className="p-3 text-text-secondary">10:00〜19:00</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※第二新卒の年収例は求人票に載っている会社全体の例で、第二新卒の入社時の金額ではありません。新卒採用の金額は研究職を除く職種の値です。</p>
        <p className="mb-10">月の平均時間外は18.5時間（2025年実績）です。年俸に時間外手当が含まれるため、月給を他社と比べるときは、残業代が別に支給されるかどうかを確認してください。正社員の平均年間給与は845万円、平均年齢は37歳です（2024年12月時点・時間外賃金とインセンティブを含む）。残業代を別に支給するゲーム会社の例は<Link href="/knowledge/capcom-shoninkyu/" className={link}>カプコンの初任給</Link>で確認できます。</p>
        <h2>応募前に確認すること</h2>
        <div className="space-y-4 mb-10">
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-navy mb-2">不採用後の再応募は1年以上あける</h3>
            <p className="text-sm text-text-secondary leading-relaxed">キャリア採用のFAQでは、再応募は前回の応募から1年以上あけるよう案内しています。応募する求人を絞ってから申し込むことをおすすめします。</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-navy mb-2">面接は平日の営業時間内</h3>
            <p className="text-sm text-text-secondary leading-relaxed">土日祝日の面接は行っていません。基本的には書類選考と1〜2回の面接で、応募から内定までの目安は2〜3週間程度です。</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-navy mb-2">副業は原則禁止</h3>
            <p className="text-sm text-text-secondary leading-relaxed">健康管理と情報漏洩防止の観点から、副業は原則として禁止されています。</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-navy mb-2">入社後はメンタートレーナー制度の対象</h3>
            <p className="text-sm text-text-secondary leading-relaxed">求人票の福利厚生欄に、新卒と第二新卒向けのメンタートレーナー制度が記載されています。案内ページには、銀行員やコンサルタントから第二新卒で入社した社員のインタビューがあります。</p>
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
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-itsumade/" className={link}>第二新卒はいつまで</Link></li>
          <li><Link href="/knowledge/cyberagent-dai2-shinsotsu/" className={link}>サイバーエージェントに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/nintendo-dai2-shinsotsu/" className={link}>任天堂に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/capcom-shoninkyu/" className={link}>カプコンの初任給</Link></li>
          <li><Link href="/company/game-salary/" className={link}>ゲーム会社の年収ランキング</Link></li>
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
