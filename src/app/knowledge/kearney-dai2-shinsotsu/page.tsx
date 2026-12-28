import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/kearney-dai2-shinsotsu/" },
  title: "A.T. カーニーに第二新卒で入れる？「中途採用・第二新卒採用」は実務経験1年以上が目安・1年未満も応募可【公式で確認】",
  description:
    "A.T. カーニー（Kearney）日本オフィスに第二新卒で応募できるかを、公式の採用サイト・FAQ・募集要項7件で確認しました。採用サイトには「中途採用・第二新卒採用」の区分があり、戦略コンサルタントの応募資格は四年制大学卒以上・実務経験1年以上で、FAQでは1年は目安としています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "A.T. カーニーに第二新卒で入れる？応募資格を公式で確認",
    description: "「中途採用・第二新卒採用」の応募資格、FAQの「1年は目安」、新卒採用の対象を公式資料で整理しています。",
  },
};

const CHECKED = "2026年12月28日";
const link = "text-teal font-bold hover:underline";

// A.T. カーニー株式会社 求人一覧（HRMOS）全7件 2026年12月28日確認
const JOBS: [string, string, string][] = [
  ["戦略コンサルタント（中途採用）", "中途採用・第二新卒採用", "四年制大学卒以上、実務経験1年以上、日本での就労が可能"],
  ["2027/2028 MBA & Master's Recruiting | Tokyo Office (Full-Time)", "海外大学院採用", "選んだ分野で最低3〜6年の経験、英語と現地語が堪能（英文の要項）"],
  ["2027 MBA Summer Associate (Tokyo Office)", "海外大学院採用（インターン）", "海外大学院に在学中の人向けの夏のインターン"],
  ["2026年 海外留学オンライン壮行会", "MBA壮行会", "海外大学院への留学予定者向けの会"],
  ["Prokura Japan", "グループ会社の募集", "学士以上、調達・サプライチェーンへの関心、日本語ビジネスレベル"],
  ["パブリックプロジェクトサポート（中途採用）", "バックオフィス採用", "官公庁・公共案件の業務経験、PMO・バックオフィス業務の経験など"],
  ["マーケティングスタッフ（中途採用）", "バックオフィス採用", "マーケティング・コミュニケーションズの実務経験8年以上、日英ビジネスレベル"],
];

const faq = [
  { q: "A.T. カーニーに第二新卒の採用枠はありますか？", a: "あります。日本オフィスの採用サイトには「中途採用・第二新卒採用」という区分があり、戦略コンサルタント（中途採用）の募集要項につながっています。応募資格は四年制大学卒以上、実務経験1年以上、日本での就労が可能な方です（2026年12月28日確認）。" },
  { q: "社会人1年目でも応募できますか？", a: "採用サイトのFAQでは、実務経験の1年は目安で、1年未満でも実務経験がある人は中途採用に応募できるとしています。ただし、大学を卒業した後にフルタイムで働いた経験がない人は、新卒として選考を受ける場合があるとしています。" },
  { q: "コンサルタントの経験は必要ですか？", a: "FAQでは「コンサルタントとしての経験は不問」としています。コンサルティング会社での経験の有無よりも、学生生活や社会人生活で直面した問題にどう取り組んできたかを重視すると説明しています。" },
  { q: "英語力やMBAは必要ですか？", a: "FAQでは、応募に際してTOEICの点数の条件や海外経験は求めないとしています。MBAも必須ではなく、MBA留学支援制度があると説明しています。入社後はプロジェクトや研修で英語を使う機会があるとも書かれています。" },
  { q: "既卒で働いたことがない場合は、どの選考に応募しますか？", a: "新卒採用（ニューノーマル採用など）の募集対象は、国内外の大学・大学院に在籍し、卒業予定の人です。FAQでは、卒業後にフルタイムの経験がない人は新卒として選考を受ける場合があるとしているため、応募前に採用窓口へ確認してください。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "Kearney 日本オフィス 採用情報", url: "https://www.jp.kearney.com/careers/working-here" },
  { label: "Kearney 日本オフィス 採用FAQ", url: "https://www.jp.kearney.com/working-here/faq" },
  { label: "Kearney 日本オフィス 新卒採用", url: "https://www.jp.kearney.com/careers/working-here/new-graduate" },
  { label: "Kearney 日本オフィス ニューノーマル（NN）採用", url: "https://www.jp.kearney.com/careers/working-here/new-graduate/new-normal-recruiting" },
  { label: "A.T. カーニー株式会社 求人一覧（HRMOS）", url: "https://hrmos.co/pages/kearney/jobs" },
  { label: "A.T. カーニー株式会社 戦略コンサルタント（中途採用）募集要項", url: "https://hrmos.co/pages/kearney/jobs/consultant" },
];

const th = "p-3 text-left min-w-[7rem]";
const td = "p-3 text-text-secondary";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "A.T. カーニーに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">A.T. カーニーに第二新卒で入れる？「中途採用・第二新卒採用」は実務経験1年以上が目安・1年未満も応募可【公式で確認】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "あり", l: "「中途採用・第二新卒採用」の区分" },
              { v: "1年以上", l: "戦略コンサルタントの実務経験の目安" },
              { v: "不問", l: "コンサルタントの経験（FAQ）" },
              { v: "7件", l: "公開中の求人（HRMOS）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">A.T. カーニー（Kearney）日本オフィスの採用サイトには<strong>「中途採用・第二新卒採用」</strong>の区分があり、第二新卒の人も戦略コンサルタントの中途採用に応募できます。応募資格は<strong>四年制大学卒以上・実務経験1年以上</strong>で、採用サイトのFAQでは<strong>「1年というのは目安」であり、1年未満でも実務経験があれば応募できる</strong>としています。コンサルタントとしての経験は問われません。</p>
          <p className="text-xs text-text-muted mt-3">日本オフィスの採用サイト・FAQ・新卒採用ページと、公開中の求人7件の募集要項を{CHECKED}に確認しました。募集の内容は時期によって変わります。</p>
        </div>

        <h2>第二新卒の人が応募できるか</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className={`${th} rounded-tl-lg`}>あなたの状況</th>
                <th className={th}>応募先</th>
                <th className={`${th} rounded-tr-lg`}>根拠</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">四年制大学卒・正社員として1年以上</td><td className={td}>戦略コンサルタント（中途採用）</td><td className={td}>募集要項の応募資格「実務経験1年以上」</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">四年制大学卒・実務経験1年未満</td><td className={td}>戦略コンサルタント（中途採用）</td><td className={td}>FAQ「1年未満であっても、実務経験をお持ちの方は中途採用にご応募いただくことができます」</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">卒業後にフルタイムの職歴がない</td><td className={td}>新卒として選考を受ける場合がある</td><td className={td}>FAQ（詳しくは問い合わせ）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">大学・大学院に在籍中</td><td className={td}>新卒採用（NN採用・サマーJOB・スプリングJOBなど）</td><td className={td}>新卒採用ページの募集対象</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※Kearney 日本オフィスの採用サイト・FAQ・募集要項をもとにした当サイトの整理です（{CHECKED}確認）。</p>
        <p className="mb-10">
          中途採用で入社する場合、ビジネスアナリスト（BA）、シニア・ビジネスアナリスト（SBA）、アソシエイト、マネージャー、プリンシパルのいずれかのポジションになり、どこから始めるかは経験に応じて選考の中で決めるとしています。第二新卒の人がどのポジションで入社するかは、要項には書かれていません。
        </p>

        <h2>戦略コンサルタント（中途採用）の募集要項</h2>
        <ul className="list-disc pl-6 space-y-2 mb-4 text-sm">
          <li><strong>応募資格</strong>：四年制大学卒以上、実務経験1年以上の方、日本での就労が可能な方</li>
          <li><strong>求めるスキル</strong>：分析力、問題解決力、論理的思考力、コミュニケーション能力（インタビュー・プレゼンテーション・社内での議論）、チームワーク</li>
          <li><strong>応募方法</strong>：履歴書・職務経歴書（和文・英文のいずれも可、PDF）をアップロード。書類選考の結果は応募日から2週間以内に連絡。1年以内の再応募は不可</li>
          <li><strong>給与</strong>：非公開（みなし残業代あり）</li>
          <li><strong>勤務地・勤務時間</strong>：東京都港区赤坂（ミッドタウン・タワー23階）、9:00〜18:00（休憩1時間）</li>
          <li><strong>教育制度</strong>：国内・海外の社内トレーニング、海外MBA留学支援制度、個人研修費用補助制度など</li>
        </ul>
        <p className="text-xs text-text-muted mb-10">※A.T. カーニー株式会社 戦略コンサルタント（中途採用）募集要項（HRMOS・{CHECKED}確認）。会社情報欄の従業員数は、東京オフィス約330名、グローバル全体約5,300名です。</p>

        <h2>公開中の求人7件</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className={`${th} rounded-tl-lg`}>求人名</th>
                <th className={th}>区分</th>
                <th className={`${th} rounded-tr-lg`}>主な条件</th>
              </tr>
            </thead>
            <tbody>
              {JOBS.map(([a, b, c]) => (
                <tr key={a} className="border-b border-gray-100"><td className="p-3 font-bold text-navy">{a}</td><td className={td}>{b}</td><td className={td}>{c}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※A.T. カーニー株式会社 求人一覧（HRMOS）の全7件（{CHECKED}確認）。区分は採用サイトの表記をもとに当サイトで付けました。MBA採用の条件は英文の要項（minimum 3-6 years）から訳しています。</p>
        <p className="mb-10">
          7件のうち、経験年数の条件が最も短いのは戦略コンサルタント（中途採用）の「1年以上」です。海外大学院採用は、採用サイトでは入学前に3年以上の実務経験がある人を対象としています。採用サイトでは、社会人・第二新卒・海外キャリアの人向けの会社紹介オンラインセミナー（確認時点の案内は1月19日開催）も案内しています。
        </p>

        <h2>ほかの戦略コンサルとの違い</h2>
        <p className="mb-4">
          同じ戦略コンサルティングファームでも、第二新卒の扱いは大きく違います。たとえば<Link href="/knowledge/rolandberger-dai2-shinsotsu/" className={link}>ローランド・ベルガー</Link>は、新卒採用を正社員の職歴がない人に限り、キャリア採用ではコンサル未経験者に事業会社等での実務経験（募集要項では5年以上、FAQでは3年以上）を求めています。カーニーは実務経験1年が目安で、条件は短めです。
        </p>
        <p className="mb-10">
          7つの戦略ファームの応募資格は<Link href="/knowledge/senryaku-consul-tenshoku/" className={link}>戦略コンサルへの転職</Link>、総合系を含む大手の第二新卒の扱いは<Link href="/knowledge/dai2-shinsotsu-consul/" className={link}>第二新卒でコンサルに転職できるか</Link>で比べています。
        </p>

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
          <li><Link href="/knowledge/rolandberger-dai2-shinsotsu/" className={link}>ローランド・ベルガーに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-consul/" className={link}>第二新卒でコンサルに転職できるか</Link></li>
          <li><Link href="/knowledge/senryaku-consul-tenshoku/" className={link}>戦略コンサルへの転職</Link></li>
          <li><Link href="/knowledge/" className={link}>活用ガイド一覧</Link></li>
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
