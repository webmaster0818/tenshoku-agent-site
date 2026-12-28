import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/rolandberger-dai2-shinsotsu/" },
  title: "ローランド・ベルガーに第二新卒で入れる？新卒枠は「職歴なし」が条件・キャリア採用の実務経験は募集要項5年／FAQ3年【公式で確認】",
  description:
    "ローランド・ベルガー日本法人に第二新卒で応募できるかを、公式の採用ページの日本の募集8件で確認しました。新卒採用は正社員の職歴がない人が対象です。キャリア採用の実務経験の条件は、募集要項（5年以上）とFAQ（3年以上）で食い違っています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ローランド・ベルガーに第二新卒で入れる？応募資格を公式で確認",
    description: "日本の募集8件の応募資格から、第二新卒が応募できる枠を整理しています。",
  },
};

const CHECKED = "2026年12月28日";
const link = "text-teal font-bold hover:underline";

// ローランド・ベルガー 採用ページ（all-jobs）に掲載の日本（Tokyo）の募集 2026年12月28日確認
const JP_JOBS: [string, string, string][] = [
  ["キャリア採用 Consultant/Senior Consultant", "経験者採用（コンサルティング）", "コンサルタント経験2年以上、または事業会社・官公庁等で5年以上の実務経験"],
  ["キャリア採用 MBAフルタイム", "MBA採用", "海外MBA等の最終学年＋MBA取得前にコンサル経験2年以上、または事業会社・官公庁等で3年以上"],
  ["【London Career Forum 2027】キャリア採用 MBA-Fulltime", "MBA採用", "（ロンドンのキャリアフォーラム向けのMBA採用）"],
  ["2027年・2028年卒新卒通年採用 Junior Consultant", "新卒採用", "2027年卒・2028年卒で、正社員／フルタイムの職歴がない人"],
  ["海外大新卒採用 Junior Consultant", "新卒採用", "海外の4年制大学・大学院を2026年または2027年に卒業する人で、正社員／フルタイムの職歴がない人"],
  ["【London Career Forum 2027】海外大新卒採用 Junior Consultant", "新卒採用", "（ロンドンのキャリアフォーラム向けの海外大新卒採用）"],
  ["Japan office MBA Summer Associate 2027 - Class of 2028", "MBAインターン", "2028年にMBAを修了する人向けの夏のインターン"],
  ["【London Career Forum 2027】Japan office MBA Summer Associate 2027 - Class of 2028", "MBAインターン", "（同上・ロンドンのキャリアフォーラム向け）"],
];

const faq = [
  { q: "ローランド・ベルガーに第二新卒の採用枠はありますか？", a: "2026年12月28日に公式の採用ページを確認したところ、日本の募集8件の中に「第二新卒」と書かれた募集はありませんでした。新卒採用（Junior Consultant）の応募資格には「正社員／フルタイムの職歴をお持ちでない方」と書かれているため、正社員として働いた経験がある人は新卒採用には応募できないと読めます。" },
  { q: "社会人2〜3年目で応募できる募集はありますか？", a: "キャリア採用（Consultant/Senior Consultant）の募集要項の応募資格は、トップマネジメントや戦略に携わるコンサルタントとしての実務経験2年以上、または事業会社や官公庁等での実務経験5年以上のいずれかです。一方、採用サイトのFAQでは、コンサル未経験でも他業種で3年以上の実務経験があれば応募できるとしています。事業会社で3年働いた人は、応募前にキャリア採用担当へ確認してください。" },
  { q: "英語力は必要ですか？", a: "キャリア採用とMBA採用の応募資格には「ビジネスレベルの英語力」と書かれています。採用サイトのFAQでは、TOEICの点数などの条件は設けていないとしています。新卒採用の応募資格には英語力の条件は書かれていませんが、日本語が母国語でない人にはJLPT N1同等の日本語力が求められます。" },
  { q: "新卒採用の選考はどのような流れですか？", a: "2027年・2028年卒の新卒通年採用の募集要項では、書類審査、Web適性検査、AI面接、ケース面接（複数回）、最終面接（対面を想定）と案内されています。入社のタイミングは毎年4月または10月です。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "Roland Berger 採用情報（募集一覧 All jobs）", url: "https://www.rolandberger.com/en/join/all-jobs" },
  { label: "Roland Berger 採用情報（日本語トップ）", url: "https://www.rolandberger.com/ja/join/join-us/overview" },
  { label: "Roland Berger 採用情報 よくある質問", url: "https://www.rolandberger.com/ja/join/your-application/faq" },
  { label: "Roland Berger 募集要項：キャリア採用 Consultant/Senior Consultant", url: "https://jobs.smartrecruiters.com/RolandBerger/744000115183927--consultant-senior-consultant" },
  { label: "Roland Berger 募集要項：キャリア採用 MBAフルタイム", url: "https://jobs.smartrecruiters.com/RolandBerger/744000010882355--mba-" },
  { label: "Roland Berger 募集要項：2027年・2028年卒新卒通年採用 Junior Consultant", url: "https://jobs.smartrecruiters.com/RolandBerger/744000162336234-2027-2028-junior-consultant-" },
  { label: "Roland Berger 募集要項：海外大新卒採用 Junior Consultant", url: "https://jobs.smartrecruiters.com/RolandBerger/744000121932057--junior-consultant-" },
];

const th = "p-3 text-left min-w-[7rem]";
const td = "p-3 text-text-secondary";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "ローランド・ベルガーに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">ローランド・ベルガーに第二新卒で入れる？新卒枠は「職歴なし」が条件・キャリア採用の実務経験は募集要項5年／FAQ3年【公式で確認】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "8件", l: "日本（東京）の募集の数" },
              { v: "0件", l: "「第二新卒」と書かれた募集" },
              { v: "職歴なし", l: "新卒採用の応募資格" },
              { v: "5年／3年", l: "コンサル未経験の場合に必要な実務経験（募集要項／FAQ）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">ローランド・ベルガーの日本法人には、第二新卒向けの採用枠はありません。新卒採用（Junior Consultant）は<strong>「正社員／フルタイムの職歴をお持ちでない方」</strong>が対象のため、正社員として働いた経験がある人は応募できません。キャリア採用の募集要項は<strong>戦略コンサルタントとしての実務経験2年以上、または事業会社・官公庁等での実務経験5年以上</strong>を条件としています。一方、同じ採用サイトのFAQには「未経験の方でも他業種で3年以上の実務経験」があれば応募できると書かれており、<strong>事業会社で3〜4年働いた人が応募できるかは、公式の記載の間で食い違っています</strong>。社会人1〜2年目の人は、どちらの条件にも届きません。</p>
          <p className="text-xs text-text-muted mt-3">公式の採用ページに掲載されている日本の募集8件と、そのうち4件の募集要項、採用サイトのFAQを{CHECKED}に確認しました。募集の内容は時期によって変わります。</p>
        </div>

        <h2>第二新卒の人が応募できるか</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className={`${th} rounded-tl-lg`}>あなたの状況</th>
                <th className={th}>新卒採用</th>
                <th className={`${th} rounded-tr-lg`}>キャリア採用</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">事業会社で正社員として1〜2年</td><td className={td}>対象外（職歴がないことが条件）</td><td className={td}>対象外（FAQは3年以上・募集要項は5年以上）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">事業会社で正社員として3〜4年</td><td className={td}>対象外</td><td className={td}>FAQでは応募できるが、募集要項の「5年以上」には届かない（要確認）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">戦略系のコンサルタントとして2年以上</td><td className={td}>対象外</td><td className={td}>応募できる</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">事業会社・官公庁等で5年以上</td><td className={td}>対象外</td><td className={td}>応募できる</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">2027年・2028年卒で正社員の職歴なし</td><td className={td}>対象</td><td className={td}>—</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※各募集要項の応募資格と採用サイトのFAQをもとにした当サイトの整理です（{CHECKED}確認）。</p>
        <p className="mb-4">
          新卒通年採用の応募資格は「各学年の新卒採用選考にご参加できなかった方」を対象とし、現在の対象を2027年卒・2028年卒としています。あわせて「正社員／フルタイムの職歴をお持ちでない方」とも書かれているため、卒業後に正社員として就職した人は、卒業からの年数にかかわらず新卒採用の対象から外れます。
        </p>
        <p className="mb-10">
          キャリア採用の条件のうち「コンサルタントとして2年以上」は、「トップマネジメントや戦略に携わる」コンサルタントとしての経験とされています。どの種類のコンサルティング経験が含まれるかは要項に書かれていないため、ITコンサルタントなどの経験で応募を考える場合は、採用担当への確認が確実です。
          なお、海外MBAに在学中の人向けのMBA採用では、MBA取得前の事業会社・官公庁等での実務経験の条件が3年以上となっています。
        </p>

        <h2>日本の募集8件の一覧</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className={`${th} rounded-tl-lg`}>募集名</th>
                <th className={th}>区分</th>
                <th className={`${th} rounded-tr-lg`}>主な応募資格</th>
              </tr>
            </thead>
            <tbody>
              {JP_JOBS.map(([a, b, c]) => (
                <tr key={a} className="border-b border-gray-100"><td className="p-3 font-bold text-navy">{a}</td><td className={td}>{b}</td><td className={td}>{c}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※Roland Berger 採用ページの募集一覧で、勤務地が Tokyo の募集（{CHECKED}確認）。括弧書きの3件は、募集名から内容を読み取ったもので、募集要項は確認していません。</p>
        <p className="mb-10">
          確認時点で、採用ページの募集一覧には世界全体で172件の募集が掲載されており、日本の募集は8件でした。日本の8件は、経験者採用1件、MBA採用2件、新卒採用3件、MBAインターン2件で、職種はいずれも経営戦略コンサルタントです。コーポレート部門（管理部門）の日本の募集はありませんでした。
        </p>

        <h2>募集要項とFAQの記載の違い</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className={`${th} rounded-tl-lg`}>項目</th>
                <th className={th}>キャリア採用の募集要項</th>
                <th className={`${th} rounded-tr-lg`}>採用サイトのFAQ</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">コンサル未経験の場合の実務経験</td><td className={td}>事業会社や官公庁等において5年以上</td><td className={td}>他業種で3年以上</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">英語力</td><td className={td}>ビジネスレベルの英語力</td><td className={td}>「TOEICスコア何点以上」などの条件は設けていない</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※キャリア採用 Consultant/Senior Consultant の募集要項と、ローランド・ベルガー採用サイト「よくある質問」（{CHECKED}確認）。</p>
        <p className="mb-10">
          どちらが現在の基準かは、公式の採用サイト上では説明されていません。応募の手続きは募集要項のページから行うため、事業会社で3〜4年の経験で応募する場合は、事前にキャリア採用担当へ確認することをおすすめします。英語については、FAQは点数の条件はないとしつつ、社内のグローバルデータベースやトレーニングは英語で行われると説明しています。
        </p>

        <h2>キャリア採用の応募資格（全文の要点）</h2>
        <ul className="list-disc pl-6 space-y-2 mb-4 text-sm">
          <li>4年制大学・大学院卒以上（学部不問）</li>
          <li>次のいずれか：トップマネジメントや戦略に携わるコンサルタントとして2年以上の実務経験／事業会社や官公庁等において5年以上の実務経験（プロジェクト単位の業務やグローバルな環境での経験は歓迎）</li>
          <li>ビジネスレベルの英語力</li>
          <li>日本語が母国語でない人は、読み書きともJLPT N1同等の日本語力</li>
          <li>ポジション（Consultant／Senior Consultant）は選考の中で経験に応じて決定</li>
        </ul>
        <p className="text-xs text-text-muted mb-4">※キャリア採用 Consultant/Senior Consultant の募集要項（{CHECKED}確認）。</p>
        <p className="mb-10">
          給与は年俸制で、金額は要項に書かれていません。研修制度として、グローバルトレーニング、海外オフィスとのエクスチェンジプログラム、MBA留学補助制度、語学学習費用補助が挙げられています。応募は採用ページの「Apply now」からのみで、メール・郵送では受け付けていません。
        </p>

        <h2>第二新卒の人が取れる道</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>ほかのコンサルティング会社で経験を積む</strong>：戦略コンサルタントとして2年以上の経験があれば、キャリア採用の条件を満たします。第二新卒の応募を受け付けるコンサルティング会社は<Link href="/knowledge/dai2-shinsotsu-consul/" className={link}>第二新卒でコンサルに転職できるか</Link>で、各社の採用区分を確認しています。</li>
          <li><strong>事業会社での経験を積む</strong>：募集要項では事業会社・官公庁等での実務経験5年以上、FAQでは他業種で3年以上が目安です。</li>
          <li><strong>海外MBAを経由する</strong>：MBA採用では、MBA取得前の事業会社等での経験の条件が3年以上です。</li>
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
          <li><Link href="/knowledge/kearney-dai2-shinsotsu/" className={link}>A.T. カーニーに第二新卒で入れるか</Link></li>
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
