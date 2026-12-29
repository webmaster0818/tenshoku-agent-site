import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/abeam-dai2-shinsotsu/" },
  title: "アビームコンサルティングに第二新卒で入れる？新卒採用は職務経験2年以下なら既卒も応募可・キャリア採用は「社会人実務経験2年以上」が多数【公式で確認】",
  description:
    "アビームコンサルティングに第二新卒で応募できるかを、2028年卒の新卒採用の募集要項とキャリア採用の求人118件で確認しました。新卒採用は卒業後の職務経験が2年以下なら既卒も応募でき、キャリア採用では応募資格に「社会人実務経験2年以上」と書く求人が多くあります。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "アビームコンサルティングに第二新卒で入れる？応募資格を公式で確認",
    description: "新卒採用の「職務経験2年以下」とキャリア採用の「社会人実務経験2年以上」の境目を、公式の募集要項と求人118件で整理しています。",
  },
};

const CHECKED = "2026年12月29日";
const link = "text-teal font-bold hover:underline";

// 2028年卒 新卒採用 募集要項（3職種）2026年12月29日確認
const NEWGRAD: [string, string, string, string][] = [
  ["Strategy Consultant職", "戦略コンサルタントコース、公共経営コンサルタントコース", "416,100円／6,656,400円", "450,100円／7,180,000円（2027年4月予定）"],
  ["Solution Consultant職", "ビジネスコンサルタントコース、デジタルコンサルタントコース", "404,400円／6,477,100円", "437,800円／6,990,800円（2027年4月予定）"],
  ["Planning & Operation職", "経営管理コース、財務経理コース、人事コース", "327,400円／5,329,000円", "354,500円／5,753,400円（2026年4月実績）"],
];

const faq = [
  { q: "アビームコンサルティングに第二新卒の採用枠はありますか？", a: "「第二新卒」という名前の採用区分はありません。ただし、2028年卒の新卒採用の応募条件は「2028年3月までに大学／大学院を卒業予定、または既に卒業されている方」かつ「卒業してから入社までの期間において、職務経験が2年以下の方」で、職務経験が2年以下であれば既卒・社会人も新卒採用に応募できます（2026年12月29日確認）。" },
  { q: "社会人2年目は新卒採用とキャリア採用のどちらに応募しますか？", a: "新卒採用の条件は「卒業から入社までの職務経験が2年以下」で、入社時点で数えます。キャリア採用では、Solution Consultant職の求人74件のうち50件が応募資格に「社会人実務経験2年以上」などと書いています。入社時点で職務経験が2年を超える見込みかどうかで、応募先が分かれます。" },
  { q: "キャリア採用で「社会人実務経験2年以上」は全部の求人の条件ですか？", a: "全部ではありません。確認した118件のうち、社会人経験の年数を応募資格に書いている求人は53件で、内訳は2年以上が50件、3年以上が2件、5年以上が1件でした。Strategy Consultant職の求人は年数ではなく、コンサルティング経験や特定の業務経験を条件にしているものが多くあります。" },
  { q: "新卒採用で英語力は問われますか？", a: "新卒採用のFAQでは「選考において英語力は問いません」としています。キャリア採用のFAQでは、英語力は必須ではないものの、募集ポジションによっては求められる場合があるとしています。" },
  { q: "応募するポジションが分からない場合はどうすればよいですか？", a: "キャリア採用には、応募すべきポジションが分からない人向けの「ポジションマッチング」の求人があり、採用担当が経歴を見て適切なポジションで選考を進めるとしています。Strategy Consultant職にも同様のオープンポジションがあります。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "アビームコンサルティング 採用情報", url: "https://www.abeam.com/jp/ja/recruit/" },
  { label: "2028年卒 Strategy Consultant職 募集要項", url: "https://www.abeam.com/jp/ja/recruit/newgrad/requirements2028/strategy-cs/" },
  { label: "2028年卒 Solution Consultant職 募集要項", url: "https://www.abeam.com/jp/ja/recruit/newgrad/requirements2028/solution-cs/" },
  { label: "2028年卒 Planning & Operation職 募集要項", url: "https://www.abeam.com/jp/ja/recruit/newgrad/requirements2028/po/" },
  { label: "新卒採用 FAQ", url: "https://www.abeam.com/jp/ja/recruit/newgrad/faq/" },
  { label: "キャリア採用 募集要項", url: "https://www.abeam.com/jp/ja/recruit/career/requirements/" },
  { label: "キャリア採用 募集ポジション一覧", url: "https://www.abeam.com/jp/ja/recruit/career/jobs/" },
  { label: "キャリア採用 FAQ", url: "https://www.abeam.com/jp/ja/recruit/career/faq/" },
  { label: "アビームコンサルティング株式会社 求人一覧（HRMOS）", url: "https://hrmos.co/pages/abeamconsulting/jobs" },
];

const th = "p-3 text-left min-w-[7rem]";
const td = "p-3 text-text-secondary";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "アビームコンサルティングに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">アビームコンサルティングに第二新卒で入れる？新卒採用は職務経験2年以下なら既卒も応募可・キャリア採用は「社会人実務経験2年以上」が多数【公式で確認】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "2年以下", l: "新卒採用に応募できる職務経験（既卒も可）" },
              { v: "118件", l: "キャリア採用の求人ページ" },
              { v: "50件", l: "「社会人実務経験2年以上」などと書いた求人" },
              { v: "問わない", l: "新卒採用の選考での英語力（FAQ）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">アビームコンサルティングに「第二新卒」という採用区分はありませんが、2028年卒の新卒採用は<strong>「既に卒業されている方」も対象</strong>で、<strong>卒業から入社までの職務経験が2年以下</strong>であれば応募できます。職務経験が2年を超える人は、キャリア採用が応募先になります。キャリア採用の求人では、応募資格に<strong>「社会人実務経験2年以上」</strong>などと書くものが118件中50件あり、ちょうど新卒採用の条件と入れ替わる形です。</p>
          <p className="text-xs text-text-muted mt-3">2028年卒の新卒採用の募集要項（3職種）・FAQと、キャリア採用の募集ポジション一覧からつながる求人ページ118件（HRMOS）を{CHECKED}に確認しました。募集の内容は時期によって変わります。</p>
        </div>

        <h2>社会人経験の年数ごとの応募先</h2>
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
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">大学・大学院を卒業済み、入社時点の職務経験が2年以下</td><td className={td}>新卒採用（2028年卒）</td><td className={td}>募集要項の応募条件「既に卒業されている方」「職務経験が2年以下の方」</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">社会人実務経験2年以上</td><td className={td}>キャリア採用（Solution Consultant職を中心に）</td><td className={td}>求人の応募資格「社会人実務経験2年以上」など（50件）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">社会人経験3年以上・コンサル経験や特定業務の経験あり</td><td className={td}>キャリア採用（Strategy Consultant職を含む）</td><td className={td}>求人ごとの必須要件（3年以上が目安の求人など）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">どのポジションか決めていない</td><td className={td}>ポジションマッチング／オープンポジション</td><td className={td}>採用担当が経歴を見て選考するポジションを決める</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">※アビームコンサルティングの新卒採用 募集要項とキャリア採用の求人ページをもとにした当サイトの整理です（{CHECKED}確認）。新卒採用の職務経験は「大学／大学院を卒業してから入社までの期間」で数えます。</p>

        <h2>2028年卒 新卒採用の募集要項</h2>
        <p className="mb-4">3つの職種とも、応募条件は次の2点をいずれも満たすことです。</p>
        <ul className="list-disc pl-6 space-y-2 mb-4 text-sm">
          <li>2028年3月までに現在在籍している大学／大学院を卒業予定の方、または既に卒業されている方</li>
          <li>大学／大学院を卒業してから入社までの期間において、職務経験が2年以下の方</li>
        </ul>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className={`${th} rounded-tl-lg`}>職種</th>
                <th className={th}>対象コース</th>
                <th className={th}>学部卒 月額／想定年収</th>
                <th className={`${th} rounded-tr-lg`}>修士・博士了 月額／想定年収</th>
              </tr>
            </thead>
            <tbody>
              {NEWGRAD.map(([a, b, c, d]) => (
                <tr key={a} className="border-b border-gray-100"><td className="p-3 font-bold text-navy">{a}</td><td className={td}>{b}</td><td className={td}>{c}</td><td className={td}>{d}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※2028年卒の各職種の募集要項（{CHECKED}確認）。想定年収は賞与年2回と時間外手当（月30時間相当）を含む理論値で、月額に固定残業代は含みません。Planning & Operation職の金額は2026年4月実績、ほかの2職種は2027年4月予定の金額です。</p>
        <p className="mb-10">
          雇用形態は3職種とも正社員（期間の定めなし・試用期間は原則6か月）です。勤務地は、戦略コンサルタントコースとSolution Consultant職・Planning & Operation職が東京、公共経営コンサルタントコースが東京・大阪・福岡です。新卒採用のFAQでは、選考で英語力は問わず、日本語はビジネスレベル以上が必要としています。
        </p>

        <h2>キャリア採用の求人118件の経験年数</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className={`${th} rounded-tl-lg`}>応募資格に書かれた社会人経験</th>
                <th className={th}>件数</th>
                <th className={`${th} rounded-tr-lg`}>主な求人</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">2年以上</td><td className={td}>50件</td><td className={td}>すべてSolution Consultant職。多くは「経験業種不問（社会人実務経験2年以上）」</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">3年以上</td><td className={td}>2件</td><td className={td}>Strategy Consultant職（顧客価値、SCMのオープンポジション）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">5年以上</td><td className={td}>1件</td><td className={td}>Solution Consultant職（電力・ガス・通信・メディア・運輸向けプロジェクトマネージャー）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">年数の書き方が上記以外・記載なし</td><td className={td}>65件</td><td className={td}>コンサルティング経験や特定業務の経験を条件にする求人、Manager以上の求人など</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※キャリア採用の募集ポジション一覧（表示は117件）からつながる HRMOS の求人ページ118件を{CHECKED}に当サイトで1件ずつ確認し、応募資格の「社会人（実務）経験N年以上」という記載で分類しました。内訳はSolution Consultant職74件、Strategy Consultant職44件です。</p>
        <p className="mb-10">
          「年数の書き方が上記以外」の中には、製造業のオープンポジション（Strategy Consultant職・東京と大阪の2件）のように、コンサルタント層は「社会人経験として3年以上が目安」としつつ「ポテンシャル層については高い思考力・成長意欲を重視」と書く求人もあります。118件の中に「第二新卒」という言葉を使った求人はありませんでした。キャリア採用の募集要項には、正規雇用者に占めるキャリア採用の比率が2024年度52.5%、2023年度65.8%、2022年度74.5%と書かれています。
        </p>

        <h2>ほかのコンサルティング会社との違い</h2>
        <p className="mb-4">
          既卒・社会人の扱いはコンサルティング会社ごとに異なります。<Link href="/knowledge/nri-dai2-shinsotsu/" className={link}>野村総合研究所</Link>は新卒採用で卒業後3年以内の人も応募でき、<Link href="/knowledge/kearney-dai2-shinsotsu/" className={link}>A.T. カーニー</Link>は「中途採用・第二新卒採用」の区分で実務経験1年以上を目安にしています。
        </p>
        <p className="mb-10">
          総合系・戦略系の大手の第二新卒の扱いは<Link href="/knowledge/dai2-shinsotsu-consul/" className={link}>第二新卒でコンサルに転職できるか</Link>で比べています。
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
          <li><Link href="/knowledge/dai2-shinsotsu-consul/" className={link}>第二新卒でコンサルに転職できるか</Link></li>
          <li><Link href="/knowledge/nri-dai2-shinsotsu/" className={link}>野村総合研究所に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/kearney-dai2-shinsotsu/" className={link}>A.T. カーニーに第二新卒で入れるか</Link></li>
          <li><Link href="/industry/consulting/" className={link}>コンサル業界におすすめの転職エージェント</Link></li>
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
