import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/smbc-dai2-shinsotsu/" },
  title: "三井住友銀行に第二新卒で入れる？「第二新卒・ポテンシャル採用」の求人あり・就労経験がある人は新卒採用の対象外【公式で確認】",
  description:
    "三井住友銀行に第二新卒で応募できるかを公式の採用サイトで確認しました。新卒採用FAQでは就労経験がある人はキャリア採用の対象で、キャリア採用には2027年5月入行の「国内法人取引関連業務（第二新卒・ポテンシャル採用）」があります。公開求人216件の内訳と応募締切も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "三井住友銀行に第二新卒で入れる？第二新卒・ポテンシャル採用を公式で確認",
    description: "新卒採用の応募区分と、キャリア採用の第二新卒向け求人の条件・締切を公式の求人で確認しています。",
  },
};

const CHECKED = "2026年12月23日";
const link = "text-teal font-bold hover:underline";

const faq = [
  { q: "三井住友銀行に第二新卒の採用枠はありますか？", a: "あります。2026年12月23日に確認したキャリア採用の公開求人に「【2027年5月入行】国内法人取引関連業務（第二新卒・ポテンシャル採用）」があり、必須要件は「業界不問」「お客さまの期待に応える情熱や拘りを強くお持ちの方」です。" },
  { q: "就労経験があっても三井住友銀行の新卒採用に応募できますか？", a: "新卒採用のよくある質問では、「過去に就労経験のある方は、キャリア採用の対象となります」と回答しています。卒業済みでも就労経験がなければ、新卒採用にエントリーできます。" },
  { q: "第二新卒・ポテンシャル採用の締切はいつですか？", a: "求人ページでは、一次応募締切が2027年1月4日（月）、最終応募締切が2027年1月25日（月）です。面接は一次応募分が2027年1月16日〜30日、最終応募分が2月6日〜14日の予定です（2026年12月23日確認）。" },
  { q: "三井住友銀行の中途採用は年に何人ですか？", a: "厚生労働省「女性の活躍推進企業データベース」では、三井住友銀行の中途採用は165人（男性139人・女性26人・再雇用を含む）です（データ集計時点 2026年3月）。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "三井住友銀行 新卒採用 よくある質問", url: "https://www.smbc-freshers.com/faq/" },
  { label: "三井住友銀行 新卒採用 募集要項", url: "https://www.smbc-freshers.com/job/" },
  { label: "三井住友銀行 キャリア採用情報", url: "https://www.smbc-careers.com/" },
  { label: "三井住友銀行 キャリア採用 求人一覧（HRMOS）", url: "https://hrmos.co/pages/smbc/jobs" },
  { label: "【2027年5月入行】国内法人取引関連業務（第二新卒・ポテンシャル採用）", url: "https://hrmos.co/pages/smbc/jobs/A1" },
  { label: "【グローバルCIB企画部】（ポテンシャル採用）海外ホールセールバンキングビジネスの戦略企画・業務推進", url: "https://hrmos.co/pages/smbc/jobs/EM1" },
  { label: "【サイバーセキュリティ統括部】サイバーセキュリティスペシャリスト（ポテンシャル採用）", url: "https://hrmos.co/pages/smbc/jobs/GB7" },
  { label: "厚生労働省 女性の活躍推進企業データベース オープンデータ（2026年12月23日版）", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/opendata/" },
];

const th = "p-3 text-left min-w-[8rem]";
// HRMOS の公開求人のうち、職種名に「ポテンシャル採用」を含む3件（2026年12月23日確認）
const POTENTIAL = [
  { t: "国内法人取引関連業務（第二新卒・ポテンシャル採用）", place: "首都圏または近畿圏", req: "業界不問。お客さまの期待に応える情熱や拘りを強く持っていること", id: "A1" },
  { t: "グローバルCIB企画部 海外ホールセールバンキングビジネスの戦略企画・業務推進", place: "東京", req: "金融機関・商社・コンサル・メーカー・官公庁などの業界経験、法人向け提案営業やM&A実務などの業務経験、TOEIC800以上", id: "EM1" },
  { t: "サイバーセキュリティ統括部 サイバーセキュリティスペシャリスト", place: "東京", req: "システム企画・開発・サービス提供等の業務経験3〜5年以上（セキュリティ業務の経験は不問）", id: "GB7" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "三井住友銀行に第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">三井住友銀行に第二新卒で入れる？「第二新卒・ポテンシャル採用」の求人あり・就労経験がある人は新卒採用の対象外【公式で確認】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "あり", l: "第二新卒・ポテンシャル採用（2027年5月入行）" },
              { v: "業界不問", l: "第二新卒・ポテンシャル採用の必須要件" },
              { v: "1月25日", l: "最終応募締切（2027年）" },
              { v: "216件", l: "キャリア採用の公開求人（2026年12月23日時点）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">三井住友銀行には、キャリア採用の中に<strong>「国内法人取引関連業務（第二新卒・ポテンシャル採用）」</strong>の求人があり、必須要件は「業界不問」です。新卒採用のよくある質問では「過去に就労経験のある方は、キャリア採用の対象」とされているため、社会人経験のある第二新卒の人はこの求人を含むキャリア採用が窓口になります。</p>
          <p className="text-xs text-text-muted mt-3">新卒採用サイト・キャリア採用サイト・公開求人（HRMOS）を{CHECKED}に確認しました。求人は募集状況により掲載が終わることがあります。</p>
        </div>

        <h2>就労経験の有無で決まる応募区分</h2>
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
              <tr className="border-b border-gray-100"><td className="p-3">卒業済みで、就労経験がない</td><td className="p-3 font-bold text-navy">新卒採用</td><td className="p-3 text-text-secondary">「既に大学を卒業していますが、新卒採用にエントリーできますか？」に「エントリー可能です」</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">就労経験がある（第二新卒を含む）</td><td className="p-3 font-bold text-navy">キャリア採用</td><td className="p-3 text-text-secondary">「過去に就労経験のある方は、キャリア採用の対象となります」</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※三井住友銀行 新卒採用 よくある質問（{CHECKED}確認）。</p>
        <p className="mb-10">
          新卒採用の募集要件はコースごとに異なり、多くのコースは「2028年9月末までに大学または大学院の学士号・修士号・博士号のいずれかを取得・取得見込みの方」です（グループリテール・不動産ソリューション・オペレーション・プロフェッショナルの3コースは2028年3月末まで、クオンツコースは修士・博士のみ）。
          卒業の時期は問わない書き方ですが、就労経験があるとキャリア採用の扱いになる点が分かれ目です。
        </p>

        <h2>第二新卒・ポテンシャル採用の条件と日程</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className={`${th} rounded-tl-lg`}>項目</th>
                <th className={`${th} rounded-tr-lg`}>求人ページの記載</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">入行時期</td><td className="p-3">2027年5月</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">業務</td><td className="p-3">国内の法人のお客さまに対する法人営業（課題解決型営業）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">配属予定</td><td className="p-3">国内法人営業部（112拠点）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">必須要件/歓迎要件</td><td className="p-3">業界不問／お客さまの期待に応える情熱や拘りを強くお持ちの方</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">研修</td><td className="p-3">入行後、計3週間程度の対面研修（東京開催）と配属先でのOJT</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">勤務地</td><td className="p-3">首都圏または近畿圏</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">給与</td><td className="p-3">応相談・社内規定による（月給制。能力・適性などを踏まえ職務等級および階層等により決定）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">応募締切</td><td className="p-3">一次 2027年1月4日（月）／最終 2027年1月25日（月）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">面接</td><td className="p-3">一次応募分 1月16日〜30日／最終応募分 2月6日〜14日（予定）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※HRMOS「【2027年5月入行】国内法人取引関連業務（第二新卒・ポテンシャル採用）」（{CHECKED}確認）。オンライン説明会（12月17日・1月13日）も案内されています。</p>
        <p className="mb-10">
          この求人で求められているのは業界経験ではなく、法人営業に取り組む意欲です。配属後の職務の例として、国内法人営業のほか、ストラクチャードファイナンス・M&A・事業承継などの本部業務や国内法人取引企画が挙げられています。
          給与は「応相談」で、新卒採用の初任給（多くのコースで月300,000円、オペレーション・プロフェッショナルコースは月250,000円）と同じかどうかは書かれていません。
        </p>

        <h2>公開求人216件のうち「ポテンシャル採用」は3件</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className={`${th} rounded-tl-lg`}>求人</th>
                <th className={th}>勤務地</th>
                <th className={`${th} rounded-tr-lg`}>必須要件（要約）</th>
              </tr>
            </thead>
            <tbody>
              {POTENTIAL.map((x) => (
                <tr key={x.id} className="border-b border-gray-100">
                  <td className="p-3"><a href={`https://hrmos.co/pages/smbc/jobs/${x.id}`} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">{x.t}</a></td>
                  <td className="p-3 whitespace-nowrap">{x.place}</td>
                  <td className="p-3 text-text-secondary">{x.req}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※HRMOS の三井住友銀行の求人一覧（3ページ・216件）から、職種名に「ポテンシャル採用」を含む求人を当サイトで抽出（{CHECKED}確認）。</p>
        <p className="mb-10">
          キャリア採用の公開求人216件のうち、職種名に「第二新卒」を含むのは1件、「ポテンシャル採用」を含むのは上の3件です。残りの多くは担当業務の経験を求める専門職の募集です。
          グローバルCIB企画部とサイバーセキュリティの2件は「ポテンシャル採用」でも業界経験やシステム業務の経験3〜5年以上を求めており、社会人1〜3年目で業界経験がない場合に条件が合うのは、主に国内法人取引関連業務の求人です。
          職種名に「未経験者可」とある求人（アセットファイナンス営業部）もありますが、金融機関での法人営業経験などがいずれか必須です。
        </p>

        <h2>中途採用の人数と働き方のデータ</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className={`${th} rounded-tl-lg`}>項目</th>
                <th className="p-3 text-right rounded-tr-lg">三井住友銀行</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">中途採用（再雇用を含む）</td><td className="p-3 text-right whitespace-nowrap">165人（男139・女26）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">月平均残業時間</td><td className="p-3 text-right whitespace-nowrap">13.2時間</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">有給休暇取得率</td><td className="p-3 text-right whitespace-nowrap">95.5%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">平均継続勤務年数</td><td className="p-3 text-right whitespace-nowrap">男17.2年・女16.8年</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「女性の活躍推進企業データベース」オープンデータ（2026年12月23日版・データ集計時点 2026年3月）。有給休暇取得率は新卒採用の募集要項の「取得率95.5％（2025年度）」と一致しています。</p>
        <p className="mb-10">
          有価証券報告書（2026年3月期）の平均年間給与は約934万円です。全年代の平均のため、第二新卒の入行時の給与の目安にはなりません。推移と算定対象は<Link href="/company/smbc/" className={link}>三井住友銀行の平均年収</Link>に掲載しています。
        </p>

        <h2>第二新卒で銀行を目指すときの進め方</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>締切を先に押さえる</strong>：第二新卒・ポテンシャル採用は入行時期（2027年5月）が決まった募集で、最終応募締切は2027年1月25日です。</li>
          <li><strong>他の金融機関の応募区分と比べる</strong>：野村證券には新卒入社3年以内を対象とした第二新卒採用があります。<Link href="/knowledge/nomura-dai2-shinsotsu/" className={link}>野村證券に第二新卒で入れるか</Link>で条件を比べられます。</li>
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
          <li><Link href="/company/smbc/" className={link}>三井住友銀行の平均年収</Link></li>
          <li><Link href="/company/smfg/" className={link}>三井住友フィナンシャルグループへの転職</Link></li>
          <li><Link href="/knowledge/nomura-dai2-shinsotsu/" className={link}>野村證券に第二新卒で入れるか</Link></li>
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
