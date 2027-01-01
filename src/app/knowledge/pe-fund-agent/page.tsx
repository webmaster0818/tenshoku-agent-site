import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/pe-fund-agent/" },
  title: "PEファンドの転職エージェント｜バイアウトファンドの求人228件を集計、投資担当は約5割・年収の中央値は1,000万〜1,500万円【2027年1月】",
  description:
    "PEファンド（バイアウトファンド）の求人を扱う転職エージェントの求人数を、2027年1月1日に公式サイトで確認しました。金融特化型のコトラの「バイアウトファンド」の求人228件を、ポジションの種類・年収・対象年齢で集計し、総合型のマイナビ転職エージェントの件数と比べています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "PEファンドの転職エージェント：バイアウトファンドの求人228件の内訳と年収",
    description: "バイアウトファンドの求人228件を当サイトが集計し、投資担当・管理部門・投資先企業の割合と年収の中央値を掲載しています。",
  },
};

const link = "text-teal font-bold hover:underline";
const th = "p-3 text-right";
const td = "p-3 text-right whitespace-nowrap";

const cards = [
  { v: "228件", l: "コトラの「バイアウトファンド」の求人" },
  { v: "86件", l: "マイナビ転職エージェントの「投資事業」の公開求人" },
  { v: "52.6%", l: "228件のうち、求人名から投資担当と分類できた求人" },
  { v: "1,000万〜1,500万円", l: "228件の年収の下限・上限の中央値（144件）" },
];

const faqData = [
  {
    q: "PEファンドの求人が多い転職エージェントはどこですか？",
    a: "2027年1月1日に公式サイトで確認したところ、金融特化型のコトラでは「バイアウトファンド」の求人が228件、職種「投資事業」が829件ありました。総合型のマイナビ転職エージェントでは、職種「投資事業」の公開求人が86件です。PEファンドの求人を探す場合は、金融特化型の件数が大きく上回っていました。",
  },
  {
    q: "PEファンドの求人は投資担当だけですか？",
    a: "コトラのバイアウトファンドの求人228件を求人名で分類すると、投資担当が120件（52.6%）、IR・ファンド管理・経理などの管理部門が48件（21.1%）、ファンドの投資先企業（投資予定先を含む）のポジションが47件（20.6%）でした。投資担当以外の求人も約半数あります。",
  },
  {
    q: "PEファンドの求人の年収はどのくらいですか？",
    a: "コトラのバイアウトファンドの求人のうち、年収の幅が表示されていた144件では、下限の中央値が1,000万円、上限の中央値が1,500万円でした。投資担当に限ると、81件で下限1,000万円・上限1,800万円です。表示されている年収はコトラの「年収イメージ」であり、確定した金額ではありません。",
  },
  {
    q: "未経験からPEファンドに転職できますか？",
    a: "228件のうち、求人名に「未経験」の語を含む求人は4件、「若手」を含む求人は7件でした。コトラの各求人に表示される「おすすめ年齢」は、30代が209件（91.7%）、20代が160件（70.2%）に付いています。投資銀行・コンサルティング・事業会社での経験を前提とする求人が大半です。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "コトラ バイアウトファンドの求人", url: "https://www.kotora.jp/job/search.php?kw=34" },
  { label: "コトラ 投資事業の求人", url: "https://www.kotora.jp/job/search.php?ch=10" },
  { label: "コトラ ファンド運営会社の求人", url: "https://www.kotora.jp/job/search.php?so=64" },
  { label: "マイナビ転職エージェント 投資事業の求人", url: "https://mynavi-agent.jp/jobsearch/job3_0644999/result.php" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "PEファンドの転職エージェント" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            PEファンドの転職エージェント｜求人数の比較と、バイアウトファンドの求人228件のポジション・年収
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {cards.map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            PEファンド（バイアウトファンド）の求人数を公式サイトで確認したところ、<strong>金融特化型のコトラは「バイアウトファンド」で228件、総合型のマイナビ転職エージェントは職種「投資事業」で公開86件</strong>でした。コトラの228件を求人名で分類すると、投資担当は約5割で、残りはファンドの管理部門や投資先企業のポジションです。年収の中央値は下限1,000万円・上限1,500万円でした。
          </p>
          <p className="text-xs text-text-muted mt-3">求人数と求人の内訳は2027年1月1日に各社の公式サイトで確認し、分類・割合・中央値は当サイトが計算しました。口コミ・体験談は掲載していません。</p>
        </div>

        <h2>PEファンドの求人を扱う転職エージェントの求人数</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[560px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">サービス</th>
                <th className={th}>求人数</th>
                <th className="p-3 text-left rounded-tr-lg">数え方</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3" rowSpan={3}><Link href="/review/kotora/" className={link}>コトラ</Link></td><td className={td}>228件</td><td className="p-3">キーワード「バイアウトファンド」の求人（<a href="https://www.kotora.jp/job/search.php?kw=34" target="_blank" rel="noopener noreferrer" className={link}>公式サイト</a>）</td></tr>
              <tr className="border-b border-gray-100"><td className={td}>829件</td><td className="p-3">職種「投資事業」の求人（<a href="https://www.kotora.jp/job/search.php?ch=10" target="_blank" rel="noopener noreferrer" className={link}>公式サイト</a>）。ベンチャーキャピタルや不動産投資会社などの求人を含む</td></tr>
              <tr className="border-b border-gray-100"><td className={td}>805件</td><td className="p-3">募集企業の種類「ファンド運営会社」の求人（<a href="https://www.kotora.jp/job/search.php?so=64" target="_blank" rel="noopener noreferrer" className={link}>公式サイト</a>）。ベンチャーキャピタルの投資先や不動産ファンドなどを含む</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/review/mynavi/" className={link}>マイナビ転職エージェント</Link></td><td className={td}>86件</td><td className="p-3">職種「投資事業」の公開求人（<a href="https://mynavi-agent.jp/jobsearch/job3_0644999/result.php" target="_blank" rel="noopener noreferrer" className={link}>公式サイト</a>）。別に非公開求人12件と表示</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※いずれも2027年1月1日に、勤務地などを指定せずに確認した件数です。分類の仕方が異なるため、件数を単純には比べられません。</p>
        <p className="mb-10">マイナビ転職エージェントの「投資事業」86件（29社）は、職種が投資事業だけの求人が17件で、残りは投資銀行系業務や会計士などを兼ねる求人でした。求人名に「PE」「プライベート」「ファンド」のいずれかを含む求人は24件（27.9%）でした。<strong>PEファンドを中心に探す場合は、ファンドの求人を種類別に絞り込める金融特化型を主に使い、総合型は事業会社の投資部門や銀行系の投資会社を探す目的で併用する</strong>方法が考えられます。</p>

        <h2>バイアウトファンドの求人228件のポジション</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[520px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">ポジションの種類</th>
                <th className={th}>件数</th>
                <th className={th}>割合</th>
                <th className="p-3 text-right rounded-tr-lg">年収の中央値（下限〜上限）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">投資担当（投資・バリューアップ・ソーシングなど）</td><td className={td}>120件</td><td className={td}>52.6%</td><td className={td}>1,000万〜1,800万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">管理部門（IR・ファンド管理・経理・法務など）</td><td className={td}>48件</td><td className={td}>21.1%</td><td className={td}>800万〜1,500万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">ファンドの投資先・投資予定先企業のポジション</td><td className={td}>47件</td><td className={td}>20.6%</td><td className={td}>750万〜1,100万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">その他</td><td className={td}>13件</td><td className={td}>5.7%</td><td className={td}>―</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※コトラのキーワード「バイアウトファンド」の求人228件を、2027年1月1日に当サイトがすべて集計しました。ポジションの種類は、求人名に含まれる語（「バリューアップ」「投資先」「投資予定先」「IR」「アドミ」「投資」など）から当サイトが分類しています。投資先のバリューアップを担うファンド側の求人は投資担当に含めました。年収の中央値は、年収の下限と上限が表示されていた求人（投資担当81件・管理部門29件・投資先企業30件）で計算し、件数が少ない「その他」は記載していません。</p>
        <p className="mb-10">投資担当の求人が約半数で、年収の上限の中央値も1,800万円と最も高くなっていました。一方、IRやファンド管理、経理・法務などの管理部門の求人も48件あり、<strong>投資経験がなくても、管理部門の専門性を生かしてファンドで働く道</strong>があります。投資先企業の求人47件は、ファンドが出資する（または出資を予定する）会社の経営企画・財務・営業・ITなどのポジションです。求人名に「外資」を含む求人は36件（15.8%）でした。</p>

        <h2>バイアウトファンドの求人の年収と対象年齢</h2>
        <p className="mb-4">228件のうち、年収の幅が表示されていた144件では、下限の中央値が1,000万円、上限の中央値が1,500万円でした。下限が1,000万円以上の求人は74件（51.4%）、上限が2,000万円以上の求人は46件（31.9%）です。コトラの求人に表示されている金額は「年収イメージ」で、経験・能力により決まると記載されている求人が多くありました。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[330px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">コトラの「おすすめ年齢」</th>
                <th className={th}>件数</th>
                <th className="p-3 text-right rounded-tr-lg">割合</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">20代</td><td className={td}>160件</td><td className={td}>70.2%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">30代</td><td className={td}>209件</td><td className={td}>91.7%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">40代</td><td className={td}>98件</td><td className={td}>43.0%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">50代以上</td><td className={td}>31件</td><td className={td}>13.6%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※1つの求人に複数の年代が表示されるため、合計は228件を超えます。年齢の表示はコトラによる目安で、応募資格の年齢制限ではありません。</p>
        <p className="mb-10">おすすめ年齢は30代が最も多く、40代以上を対象とする求人は半数以下でした。求人名に「未経験」の語を含む求人は4件、「若手」は7件で、投資銀行・コンサルティングファーム・事業会社での実務経験を持つ人を対象とする求人が中心です。</p>

        <h2>エージェントに伝えておきたいこと</h2>
        <ul className="mb-10">
          <li><strong>希望するポジション</strong>：投資担当、バリューアップ、IR・ファンド管理、投資先企業の経営ポジションのどれを希望するかを伝えます。</li>
          <li><strong>示せる経験</strong>：M&amp;Aの案件経験、財務モデリング、事業会社での経営企画や事業再生の経験など、確認できる内容を職務経歴書に記載します。</li>
          <li><strong>ファンドの種類</strong>：外資系・独立系・金融機関系、投資対象の規模など、希望する条件を先に伝えると紹介の精度が上がります。</li>
        </ul>

        <h2>よくある質問</h2>
        <div className="mb-10">
          {faqData.map((x) => (
            <details key={x.q} className="faq-item">
              <summary>{x.q}</summary>
              <div className="faq-answer">{x.a}</div>
            </details>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/knowledge/toushi-ginkou-agent/" className={link}>投資銀行の転職エージェント</Link></li>
          <li><Link href="/knowledge/fudosan-fund-tenshoku/" className={link}>不動産ファンドへの転職</Link></li>
          <li><Link href="/knowledge/keiei-kikaku-agent/" className={link}>経営企画の転職エージェント</Link></li>
          <li><Link href="/review/kotora/" className={link}>コトラはどんな転職エージェント？</Link></li>
          <li><Link href="/review/yamato-hc/" className={link}>ヤマトヒューマンキャピタル（M&amp;A・ファンド・コンサル転職）</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">求人の件数と内訳は2027年1月1日に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
