import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/salesforce-dai2-shinsotsu/" },
  title: "セールスフォースに第二新卒で入れる？新卒枠は「就業経験1年以下」が対象・中途求人70件の必須経験年数を集計【公式で確認】",
  description:
    "セールスフォース・ジャパンの新卒採用（2027年入社）は、就業経験1年以下なら応募できる条件でした。中途採用は公式の求人70件を全件確認し、「第二新卒」の表記は0件、必須経験2年以上が1件、3年以上が14件です。応募時の注意点も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "セールスフォースに第二新卒で入れる？新卒枠と中途求人70件の条件",
    description: "公式の求人70件を全件確認し、必須の経験年数を集計しています。",
  },
};

const CHECKED = "2026年12月22日";
const link = "text-teal font-bold hover:underline";

// align：列ごとの寄せ（l＝左・r＝右）
function Table({ head, rows, align }: { head: string[]; rows: ReactNode[][]; align: string }) {
  const c = (i: number) => (align[i] === "r" ? " text-right whitespace-nowrap" : " text-left");
  return (
    <div className="overflow-x-auto mb-4">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-navy text-white">
            {head.map((h, i) => (
              <th key={h} className={`p-3${c(i)}${i === 0 ? " rounded-tl-lg" : ""}${i === head.length - 1 ? " rounded-tr-lg" : ""}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, j) => (
            <tr key={j} className="border-b border-gray-100">
              {r.map((x, i) => (
                <td key={i} className={`p-3${c(i)}${i === 0 ? " font-bold text-navy" : ""}`}>{x}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Salesforce 公式求人サイト（勤務地：日本）の求人70件の必須要件に書かれた最も長い年数（2026-12-22）
const YEARS: [string, number][] = [["2年以上", 1], ["3年以上", 14], ["4年以上", 3], ["5年以上", 25], ["6〜7年以上", 5], ["10年以上", 7], ["年数の記載なし（必須欄に経験の内容のみ記載、または歓迎条件のみに年数を記載）", 15]];
const TOTAL = YEARS.reduce((t, x) => t + x[1], 0);
// 必須の年数が3年以下の求人の例 [職種, 必須の経験]
const JOBS: [string, string][] = [
  ["Associate Trail Architect（アソシエイト・ソリューションコンサルタント）", "システム開発・導入プロジェクトへの参画経験2年以上"],
  ["Account Executive, Commercial Sales (SB/GRB)", "法人営業経験3年以上（有形・無形、IT・非ITを問わない）"],
  ["Account Executive, GRB Sales（名古屋）", "法人営業経験3年以上（有形・無形、IT・非ITを問わない）"],
  ["Account Executive - GB/MM（中堅・準大手企業担当）", "IT業界での法人営業経験3年以上"],
  ["Account Executive, Tableau（大阪）", "無形商材やITソリューションの提案営業経験（目安3年以上）"],
  ["Account Executive, Tableau（中堅・地方エリア担当）", "無形商材やITソリューションの提案営業経験（目安3年以上）"],
  ["Technical Support Engineer（Service Cloud）", "エンジニアリング、プログラミング、テクニカルサポートのいずれかの実務経験3年以上"],
  ["Technical Support Engineer - Security", "開発などの実務経験、またはテクニカルサポート経験3年以上"],
  ["Customer Success Manager, Associate/Senior Associate (Technical)", "カスタマーサクセス、技術コンサルティングなどの経験3年以上"]
];
const faq = [
  {
    q: "セールスフォースに第二新卒の採用枠はありますか？",
    a: "2026年12月22日時点の公式求人サイトでは、日本勤務の求人70件に「第二新卒」と書かれた求人はありませんでした。就業経験が1年以下の人は、新卒採用の対象になる可能性があります（2027年入社の募集要項の場合）。転職サイトなどに別の求人が掲載されている場合があるため、あわせて確認してください。",
  },
  {
    q: "既卒でも新卒採用に応募できますか？",
    a: "マイナビ2028に掲載された前年度（2027年入社）の募集要項には「既卒の方もご応募可能です」と記載されています。対象は、四年制大学または大学院を卒業・修了し、就業経験が1年以下の人です。2028年入社の条件は、募集要項が公開されてから確認してください。",
  },
  {
    q: "営業経験が3年あれば応募できますか？",
    a: "応募できる求人があります。中小企業向けの営業職（Account Executive, Commercial Sales など）は、法人営業経験3年以上が必須で、有形・無形、IT・非ITを問わないと書かれています。大企業向けの営業職は、IT業界での法人営業5年以上を求めるものが中心です。",
  },
  {
    q: "一度に何件まで応募できますか？",
    a: "確認した70件すべてに、12か月以内の応募は最大3件までにするよう案内があります。経験に合う求人を選んで応募してください。",
  },
  {
    q: "英語力は必要ですか？",
    a: "求人によって異なります。日本語の必須要件に英語を挙げていない営業職もあれば、ビジネスレベルの英語を求める企画・運用系の求人もあります。応募する求人の必須要件を確認してください。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "Salesforce 公式求人サイト（External Career Site）", url: "https://salesforce.wd12.myworkdayjobs.com/External_Career_Site" },
  { label: "Salesforce 新卒向け求人サイト（Futureforce New Grad Roles）", url: "https://salesforce.wd12.myworkdayjobs.com/Futureforce_NewGradRoles" },
  { label: "Salesforce インターンシップ求人サイト（Futureforce Internships）", url: "https://salesforce.wd12.myworkdayjobs.com/Futureforce_Internships" },
  { label: "Salesforce 採用情報（日本語）", url: "https://www.salesforce.com/jp/company/careers/" },
  { label: "マイナビ2028 (株)セールスフォース・ジャパン 前年度採用データ", url: "https://job.mynavi.jp/28/pc/corpinfo/displayPrevEmployment/index?corpId=109155&recruitingCourseId=27051934" },
  { label: "マイナビ2028 (株)セールスフォース・ジャパン インターンシップ＆仕事体験", url: "https://job.mynavi.jp/28/pc/corpinfo/displayInternship/index?corpId=109155&optNo=aGT7q" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "セールスフォースに第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            セールスフォースに第二新卒で入れる？新卒枠は就業経験1年以下が対象・中途求人70件の必須経験年数を集計【公式で確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "1年以下", l: "新卒採用の対象になる就業経験（2027年入社）" },
              { v: "0件", l: "中途求人70件のうち「第二新卒」と書かれた求人" },
              { v: "1件", l: "必須の経験が2年以上の中途求人" },
              { v: "14件", l: "必須の経験が3年以上の中途求人" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            セールスフォース・ジャパンの新卒採用は、2027年入社の募集要項では<strong>「就業経験が1年以下の方」が対象で、既卒の人も応募できます</strong>。中途採用では、公式サイトに掲載された日本勤務の求人70件に第二新卒向けの求人はなく、<strong>必須の経験は「5年以上」が最も多く、最も短いものは2年以上</strong>でした。
          </p>
          <p className="text-xs text-text-muted mt-3">
            Salesforceの公式求人サイトとマイナビ2028の掲載内容を、いずれも{CHECKED}に確認しました。求人の掲載は随時変わります。
          </p>
        </div>

        <h2>就業経験の年数別の応募先</h2>
        <Table
          head={["あなたの状況", "応募先", "確認できた条件"]}
          align="lll"
          rows={[
            ["既卒・就業経験1年以下", "新卒採用", "「就業経験が1年以下の方」「既卒の方もご応募可能です」（2027年入社の募集要項）"],
            ["就業経験1年超〜3年未満", "中途採用（応募できる求人は少ない）", "必須の年数が2年以上の求人は1件。年数の記載がない求人は、経験の内容を確認"],
            ["就業経験3年以上", "中途採用", "必須の年数が3年以上の求人は14件（障害者採用1件を含む）"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※新卒採用の条件はマイナビ2028の前年度採用データ、中途採用はSalesforceの公式求人サイトの記載です（{CHECKED}確認）。</p>

        <h2>新卒採用の条件（2027年入社の募集要項）</h2>
        <Table
          head={["項目", "内容"]}
          align="ll"
          rows={[
            ["対象", "四年制大学もしくは大学院を卒業・修了し、2027年4月もしくは10月に入社可能で、就業経験が1年以下の人"],
            ["既卒", "応募可能"],
            ["学部・学科", "全学部・全学科"],
            ["募集人数", "36〜40名（2026年入社の実績は23名）"],
            ["初任給（2025年4月実績）", "年俸5,040,000円。基本月額324,051円、みなし労働30時間分の固定割増賃金75,949円、業績給"],
          ]}
        />
        <p className="mb-10">
          第二新卒でも、就業経験が1年以下であれば新卒採用の対象になる条件です。ただし、これは2027年入社の募集要項で、2028年入社の条件は{CHECKED}時点で確認できていません。マイナビ2028に掲載されているインターンシップは、大学・大学院に在籍中の人が対象です。
          Salesforceの新卒向け求人サイトに掲載されている13件と、インターンシップの15件には、日本勤務の募集はありませんでした。
        </p>

        <h2>中途求人{TOTAL}件の必須経験年数</h2>
        <Table
          head={["必須の経験年数", "件数", "割合"]}
          align="lrr"
          rows={YEARS.map((x) => [x[0], `${x[1]}件`, `${Math.round((x[1] / TOTAL) * 100)}%`])}
        />
        <p className="text-xs text-text-muted mb-4">
          ※公式求人サイトで勤務地が日本の求人{TOTAL}件をすべて開き、必須要件に書かれた年数のうち最も長いものを当サイトで分類しました。「3〜5年以上」のような幅のある記載は短いほうの年数で数え、歓迎条件の年数は含めていません。同じ職種が複数の求人として掲載されているものも、そのまま数えています。
        </p>
        <p className="mb-10">
          最も多いのは「5年以上」の{YEARS[3][1]}件で、全体の3分の1を超えます。大企業向けの営業職（Account Executive）の多くが、IT業界での法人営業5年以上を必須にしているためです。
          社会人経験が3年に満たない人が年数の条件を満たせる求人は限られます。
        </p>

        <h2>必須の経験が3年以下の主な求人</h2>
        <Table head={["職種", "必須の経験"]} align="ll" rows={JOBS.map((x) => [x[0], x[1]])} />
        <p className="text-xs text-text-muted mb-4">※{CHECKED}時点の掲載。営業・技術・顧客支援の求人から抜粋しています。求人は随時入れ替わります。</p>
        <p className="mb-10">
          第二新卒に最も近い条件は、Associate Trail Architectです。Salesforce製品の導入プロジェクトに、シニアアーキテクトのサポートを受けながら参画する職種で、システム開発・導入プロジェクトの経験2年以上が必須です。Salesforceの認定資格は歓迎条件に挙げられています。
          IT業界の経験がない場合は、非ITの法人営業経験3年以上で応募できる中小企業向けの営業職が候補になります。
        </p>

        <h2>第二新卒でセールスフォースを目指すときの進め方</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "就業経験が1年以下なら新卒採用の条件を確認する", d: "新卒採用は年度ごとに募集要項が変わります。応募資格に質問がある場合は、新卒採用チームに問い合わせるよう案内されています。" },
            { t: "応募する求人を3件までに絞る", d: "公式の求人には、12か月以内の応募は最大3件までにするよう記載されています。必須要件を満たす求人から優先して選んでください。" },
            { t: "先に3年の経験を積む選択肢も検討する", d: "法人営業やシステム導入の経験が3年になると、応募できる求人が増えます。Salesforceの導入支援会社やIT企業の営業職で経験を積んでから応募する方法もあります。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>よくある質問</h2>
        <div className="space-y-4 mb-10">
          {faq.map((f) => (
            <div key={f.q} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">Q. {f.q}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に入れるか</Link></li>
          <li><Link href="/knowledge/ibm-dai2-shinsotsu/" className={link}>日本IBMに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/amazon-dai2-shinsotsu/" className={link}>Amazonに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/it-eigyo-agent/" className={link}>IT営業の転職エージェント</Link></li>
          <li><Link href="/company/saas-salary/" className={link}>SaaS企業の年収ランキング</Link></li>
          <li><Link href="/type/second-new-grad/" className={link}>第二新卒向けの転職エージェント</Link></li>
        </ul>

        <h2>出典</h2>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{s.label}（{CHECKED}確認）</a>
            </li>
          ))}
        </ul>
      </article>
    </>
  );
}
