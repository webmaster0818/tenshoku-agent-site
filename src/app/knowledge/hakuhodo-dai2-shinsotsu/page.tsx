import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/hakuhodo-dai2-shinsotsu/" },
  title: "博報堂に第二新卒で入れる？新卒採用は「就業経験のないこと」が条件・キャリア採用は経験2年以上の募集が中心【公式採用ページで確認】",
  description:
    "博報堂に第二新卒で応募できるかを、公式の新卒採用・キャリア採用ページと有価証券報告書で確認しました。新卒採用の応募資格は「就業経験のないこと」で、第二新卒向けの採用枠は見当たりません。掲載中のキャリア採用の必須経験、中途採用比率、平均年間給与1,099万円も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "博報堂に第二新卒で入れる？採用区分を公式採用ページで確認",
    description: "新卒採用は就業経験のない人が対象です。キャリア採用の募集ごとの必須経験年数も掲載しています。",
  },
};

const CHECKED = "2026年12月4日";
const link = "text-teal font-bold hover:underline";
const th = "p-3 text-right";

// 博報堂DYホールディングス 第23期 有価証券報告書（2026年3月31日現在）「最大人員会社の状況」㈱博報堂
const YUHO = { employees: 4580, age: 40.1, tenure: 12.4, salary: 10990 };

// 博報堂 キャリア採用サイト「正規雇用労働者の中途採用比率」（2026年4月1日時点）
const CAREER_RATIO = [
  { y: "2023年度", v: 35 },
  { y: "2024年度", v: 26 },
  { y: "2025年度", v: 35 },
];

// 博報堂DYホールディングス ESGデータブック2026「採用・離職」（国内主要事業会社の合計）
const HIRES = [
  { y: "2022年度", newGrad: 464, career: 926, stay: 74.7, quit: 5.3 },
  { y: "2023年度", newGrad: 545, career: 497, stay: 82.8, quit: 6.7 },
  { y: "2024年度", newGrad: 466, career: 312, stay: 85.2, quit: 7.7 },
  { y: "2025年度", newGrad: 370, career: 522, stay: 85.2, quit: 8.5 },
];

// キャリア採用 募集一覧（HRMOS・キャリア採用サイトから遷移）に掲載中の募集の必須経験（2026年12月4日時点・抜粋）
const JOBS = [
  { job: "マーケティングシステムコンサルタント", type: "正社員", req: "経験年数は問わない（事業会社のIT企画・PM/PMOなどの経験）" },
  { job: "リテールマーケティングプロデューサー", type: "正社員", req: "広告・販促・コマース領域などの経験 2年以上" },
  { job: "マーケティング業務変革プロデューサー", type: "正社員", req: "法人営業などの経験 2年以上" },
  { job: "メディアプロデューサー（テレビ）【未経験者歓迎】", type: "契約社員", req: "法人営業などの提案経験 目安3年程度" },
  { job: "CRMプロデューサー", type: "正社員", req: "業務経験 3年以上" },
  { job: "ビジネスプロデューサー（マーケティング×AI）", type: "正社員", req: "広告会社などでの営業・プランニング 3年以上目安" },
  { job: "AIビジネス推進", type: "正社員", req: "AI領域のコンサルティング業務経験 3年以上" },
  { job: "ビジネスプロデューサー（関西・地域限定正社員）", type: "正社員", req: "広告会社の営業・事業会社のマーケティング業務 目安5年以上" },
  { job: "セールス／事業変革コンサルタント", type: "正社員", req: "コンサルティング業務経験 5年以上" },
  { job: "ビジネスプロデューサー【経験者限定採用】", type: "正社員", req: "総合広告代理店またはネット専業代理店での勤務経験（年数の記載なし）" },
];

const faq = [
  {
    q: "博報堂に第二新卒の採用枠はありますか？",
    a: `${CHECKED}時点で、博報堂の新卒採用サイト・キャリア採用サイト・キャリア採用の募集一覧に「第二新卒」「既卒」という名前の採用枠は見当たりませんでした。就業経験がある人は、キャリア採用の募集ごとの必須経験を満たせば応募できます。`,
  },
  {
    q: "社会人経験があると博報堂の新卒採用に応募できませんか？",
    a: "2028年卒の新卒採用の募集要項では、応募資格の1番目が「就業経験のないこと。」です。インターンシップも「就業経験のない方であれば、どなたでも参加することができます」とされています。一度就職して働いた人は、新卒採用ではなくキャリア採用に応募することになります。",
  },
  {
    q: "大学を卒業した既卒でも博報堂の新卒採用に応募できますか？",
    a: "募集要項で卒業済みの人が応募できると読めるのは、学士号以上を取得済み（卒業後2年以内に限る）で、その後別の専門学校等に在籍し、2028年3月までに卒業・修了見込みの場合です。卒業後に学校に在籍していない既卒者を対象とする記載はありません。",
  },
  {
    q: "社会人1〜2年目で応募できるキャリア採用の募集はありますか？",
    a: `${CHECKED}時点で、必須経験の年数を「2年以上」とする募集が2件、「経験年数は問いません」とする募集が1件ありました。ただし、いずれも特定分野の実務経験が必要です。募集は随時変わるため、応募時点の募集要項を確認する必要があります。`,
  },
  {
    q: "博報堂の平均年収はいくらですか？",
    a: `博報堂DYホールディングスの第23期 有価証券報告書（2026年3月31日現在）の「最大人員会社の状況」で、株式会社博報堂の平均年間給与は${YUHO.salary.toLocaleString("ja-JP")}千円（平均年齢${YUHO.age}歳・平均勤続年数${YUHO.tenure}年・${YUHO.employees.toLocaleString("ja-JP")}名）です。新卒の待遇は、2028年卒の募集要項で年俸制3,600,000円（月額300,000円）＋超過勤務手当＋業績賞与と記載されています。`,
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "博報堂 新卒採用 募集要項（2028年卒・応募資格・待遇・選考時期）", url: "https://hakusuku.jp/recruit/information/" },
  { label: "博報堂 新卒採用 Q&A", url: "https://hakusuku.jp/recruit/information/faq/" },
  { label: "博報堂 キャリア採用 ポジション一覧", url: "https://hakuhodo-career.jp/position" },
  { label: "博報堂 キャリア採用 メッセージ（正規雇用労働者の中途採用比率）", url: "https://hakuhodo-career.jp/message" },
  { label: "博報堂 キャリア採用 募集一覧（HRMOS）", url: "https://hrmos.co/pages/hmp-career/jobs" },
  { label: "博報堂 会社概要", url: "https://www.hakuhodo.co.jp/about/company/profile/headoffice/" },
  { label: "博報堂DYホールディングス ESGデータブック2026（採用・離職）", url: "https://www.hakuhodody-holdings.co.jp/assets/pdf/csr/2026/esg_databook_2026.pdf" },
  { label: "EDINET 博報堂DYホールディングス 第23期 有価証券報告書（2026年6月25日提出・S100YHXU）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YHXU.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "博報堂に第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            博報堂に第二新卒で入れる？新卒採用は「就業経験のないこと」が条件・キャリア採用は経験2年以上の募集が中心【公式採用ページで確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "キャリア採用", l: "就業経験がある人の応募区分" },
              { v: "2年以上", l: `経験年数を明記した募集で最も短い条件（${CHECKED}）` },
              { v: `${CAREER_RATIO[2].v}%`, l: "正規雇用労働者の中途採用比率（2025年度）" },
              { v: `${(YUHO.salary / 10).toFixed(0)}万円`, l: "博報堂の平均年間給与（有価証券報告書）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            博報堂には「第二新卒」という名前の採用枠は見当たらず、<strong>新卒採用は「就業経験のないこと」が応募資格のため、一度就職した人はキャリア採用への応募</strong>になります。
            キャリア採用は職種ごとの募集で、{CHECKED}時点で経験年数を明記した募集の条件は「2年以上」から「5年以上」でした。
            「経験年数は問いません」とする募集もありますが、いずれも特定分野の実務経験が求められます。社会人1〜2年目の場合は、応募できる募集が限られる点に注意が必要です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            博報堂の採用サイト・募集一覧・博報堂DYホールディングスのESGデータブックと有価証券報告書は、いずれも{CHECKED}に確認しました。募集職種と応募条件は随時変わります。
          </p>
        </div>

        <h2>就業経験の有無で決まる応募区分</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">あなたの状況</th>
                <th className="p-3 text-left">応募区分</th>
                <th className="p-3 text-left rounded-tr-lg">公式の記載</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3">2028年3月までに大学・大学院を卒業・修了見込みで、就業経験がない</td>
                <td className="p-3 font-bold text-navy">新卒採用（総合職）</td>
                <td className="p-3 text-text-secondary">「1.就業経験のないこと。」（2028年卒 募集要項）</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">学士号を取得済み（卒業後2年以内）で、その後別の専門学校等に在籍中</td>
                <td className="p-3 font-bold text-navy">新卒採用（総合職）</td>
                <td className="p-3 text-text-secondary">「卒業後2年以内に限る」「2028年3月までに卒業・修了見込みであること」（同）</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">就業経験がある（第二新卒を含む）</td>
                <td className="p-3 font-bold text-navy">キャリア採用（職種別）</td>
                <td className="p-3 text-text-secondary">募集ごとに必須の経験を記載（第二新卒の採用枠の記載なし）</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※博報堂 新卒採用 募集要項（2028年卒）・キャリア採用ポジション一覧（{CHECKED}確認）。新卒採用Q&amp;A（41問）にも第二新卒・既卒に関する質問はありませんでした。
        </p>
        <p className="mb-10">
          2028年卒の新卒採用は総合職（ビジネスプロデュース、ストラテジックプラニング、クリエイティブ、PR、メディアプロデュースなど）で、募集人数は120名（予定）です。
          選考は主に夏・冬・春の3つのタイミングで行われ、夏と冬は原則としてインターンシップを経由した選考とされています。
          待遇は年俸制3,600,000円（月額300,000円）＋超過勤務手当＋業績賞与で、月30時間の時間外労働をした場合の支給モデルは月額379,800円＋業績賞与と記載されています。
        </p>

        <h2>キャリア採用の募集と必須経験（掲載中の募集から10件）</h2>
        <p className="mb-4">
          キャリア採用はポジションごとの募集で、応募は募集一覧（HRMOS）から行います。{CHECKED}時点で掲載されていた32件のうち、営業・プロデュース・コンサルティング系の募集の必須経験は次のとおりです。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種</th>
                <th className="p-3 text-left">雇用形態</th>
                <th className="p-3 text-left rounded-tr-lg">必須経験の記載（要約）</th>
              </tr>
            </thead>
            <tbody>
              {JOBS.map((x) => (
                <tr key={x.job} className="border-b border-gray-100">
                  <td className="p-3">{x.job}</td>
                  <td className="p-3 whitespace-nowrap">{x.type}</td>
                  <td className="p-3">{x.req}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※博報堂 キャリア採用 募集一覧（HRMOS）の各募集要項（{CHECKED}確認）。このほかにアルムナイ採用・障がい者採用、専門職（産業保健師・施工管理など）の募集が掲載されています。募集は随時変わります。
        </p>
        <p className="mb-10">
          正社員の募集の多くは、固定支給額が月額542,500円〜840,000円（裁量手当・賞与を含む年俸制）と記載されています。
          選考の流れは書類選考、WEB適性検査と1次面接、最終面接です。
          「【未経験者歓迎】」と書かれたメディアプロデューサーの募集も、法人営業などの提案経験（目安3年程度）が必須とされており、社会人経験がほとんどない人を対象とした募集ではありません。
        </p>

        <h2>中途採用比率と採用人数の推移</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className={th}>新卒採用者数</th>
                <th className={th}>キャリア採用者数</th>
                <th className={th}>新卒の3年後定着率</th>
                <th className="p-3 text-right rounded-tr-lg">離職率</th>
              </tr>
            </thead>
            <tbody>
              {HIRES.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.newGrad}人</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.career}人</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.stay}%</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.quit}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※博報堂DYホールディングス ESGデータブック2026「採用・離職」（{CHECKED}確認）。博報堂単体ではなく国内主要事業会社の合計で、2025年度は博報堂・大広・読売広告社・Hakuhodo DY ONE・ソウルドアウト・オプト・博報堂テクノロジーズの7社です。
        </p>
        <p className="mb-10">
          博報堂単体の数値としては、キャリア採用サイトに正規雇用労働者の中途採用比率が{CAREER_RATIO.map((x) => `${x.y} ${x.v}%`).join("・")}と掲載されています（2026年4月1日時点）。
          採用の3〜4人に1人程度が中途採用で、キャリア採用は継続的に行われています。
          ただし、第二新卒を名目にした採用枠はないため、応募できるかどうかは募集ごとの必須経験で決まります。
        </p>

        <h2>第二新卒で博報堂を目指すときの進め方</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "就業経験がなければ新卒採用の応募資格を確認する", d: "新卒採用は「就業経験のないこと」が条件です。卒業済みの場合は、卒業後2年以内で別の学校に在籍しているなど、募集要項の条件に当てはまるかを先に確認します。" },
            { t: "就業経験があれば募集一覧の必須経験を確認する", d: "キャリア採用は職種ごとに必須経験が異なり、2年以上の経験で応募できる募集もあります。今の仕事で積める経験（法人営業・広告/販促・IT企画など）が、どの募集の条件に近いかを確認しておくと準備が進めやすくなります。" },
            { t: "経験の浅いうちはグループ会社や他の広告会社も比べる", d: "社会人1〜2年目で募集の条件に届かない場合は、博報堂DYグループ各社の採用や、他の広告会社・デジタルマーケティング会社も比較対象になります。若手向けの求人を扱う転職エージェントに、経験年数で応募できる求人を確認してもらう方法もあります。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          第二新卒の転職全般は<Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link>、若手向けのエージェントは<Link href="/age/20s/" className={link}>20代の転職エージェント比較</Link>にまとめています。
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
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-itsumade/" className={link}>第二新卒はいつまでか</Link></li>
          <li><Link href="/knowledge/marubeni-dai2-shinsotsu/" className={link}>丸紅に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/cyberagent-dai2-shinsotsu/" className={link}>サイバーエージェントに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/nttdata-dai2-shinsotsu/" className={link}>NTTデータに第二新卒で入れるか</Link></li>
          <li><Link href="/age/20s/" className={link}>20代の転職エージェント比較</Link></li>
          <li><Link href="/knowledge/tedori-gesshu-35man/" className={link}>手取り35万円に必要な額面（月給・年収の逆算）</Link></li>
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
