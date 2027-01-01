import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/sharoushi-agent/" },
  title: "社労士の転職エージェント｜社労士事務所の公開求人118件を集計、年収の中央値は400万〜611.5万円【2027年1月】",
  description:
    "社会保険労務士（社労士）の求人を扱う転職エージェントの求人数を、2027年1月1日に公式サイトで確認しました。マイナビ転職エージェントの社労士事務所の公開求人118件を年収・勤務地・働き方で集計し、第58回社労士試験の合格者データも掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "社労士の転職エージェント：社労士事務所の公開求人118件の年収と働き方",
    description: "社労士事務所の公開求人118件を当サイトが集計し、年収の中央値、勤務地、在宅勤務の割合を掲載しています。",
  },
};

const link = "text-teal font-bold hover:underline";
const th = "p-3 text-right";
const td = "p-3 text-right whitespace-nowrap";

const cards = [
  { v: "599件", l: "マイナビ転職エージェントで資格「社会保険労務士」に該当する公開求人" },
  { v: "209件", l: "リクルートエージェントの「社会保険労務士」の公開求人" },
  { v: "118件", l: "マイナビ転職エージェントの「社会保険労務士事務所」の公開求人" },
  { v: "400万〜611.5万円", l: "社労士事務所の求人の年収の下限・上限の中央値（86件）" },
];

const faqData = [
  {
    q: "社労士の求人が多い転職エージェントはどこですか？",
    a: "2027年1月1日に公式サイトで確認したところ、マイナビ転職エージェントでは資格「社会保険労務士」に該当する公開求人が599件、職種「社会保険労務士事務所」が118件でした。リクルートエージェントの職種「社会保険労務士」は209件、管理部門・士業に特化したMS Agentの「社会保険労務士」は104件です。数え方が各社で異なるため、件数は目安です。",
  },
  {
    q: "社労士事務所の求人の年収はどのくらいですか？",
    a: "マイナビ転職エージェントの社労士事務所の公開求人118件のうち、年収の幅が表示されていた86件では、下限の中央値が400万円、上限の中央値が611.5万円でした。下限が400万円未満の求人は34件（39.5%）、上限が1,000万円以上の求人は12件（14.0%）です。",
  },
  {
    q: "社労士の資格を取ったばかりでも転職できますか？",
    a: "社労士事務所の公開求人118件のうち、「業界未経験歓迎」が付いた求人は32件（27.1%）、求人名に「未経験」の語を含む求人は9件（7.6%）でした。なお、社労士として登録するには、試験合格に加えて労働社会保険諸法令の事務に2年以上従事するか、厚生労働大臣が指定した講習を修了する必要があります（厚生労働省の合格発表資料）。",
  },
  {
    q: "社労士事務所以外に、資格を生かせる求人はありますか？",
    a: "一般企業の人事部門の労務担当も選択肢です。マイナビ転職エージェントの職種「労務・給与社保」の公開求人は1,329件で、社労士事務所の約11倍でした（2027年1月1日確認）。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "マイナビ転職エージェント 社会保険労務士事務所の求人", url: "https://mynavi-agent.jp/jobsearch/job3_0537999/result.php" },
  { label: "マイナビ転職エージェント 資格「社会保険労務士」の求人", url: "https://mynavi-agent.jp/jobsearch/skill_1201004/result.php" },
  { label: "マイナビ転職エージェント 労務・給与社保の求人", url: "https://mynavi-agent.jp/jobsearch/job3_0961136/result.php" },
  { label: "リクルートエージェント 社会保険労務士の求人", url: "https://www.r-agent.com/job_search/oc-consulting/omc-1100/" },
  { label: "MS Agent 社会保険労務士の求人・転職情報", url: "https://www.jmsc.co.jp/entry/sharoushi/" },
  { label: "社会保険労務士試験オフィシャルサイト 合格発表", url: "https://www.sharosi-siken.or.jp/results/" },
  { label: "厚生労働省 第58回社会保険労務士試験の合格者発表（PDF）", url: "https://www.sharosi-siken.or.jp/wp-content/uploads/2026/09/社会保険労務士試験の合格者の発表について_2026.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "社労士の転職エージェント" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            社労士の転職エージェント｜求人数の比較と、社労士事務所の公開求人118件の年収・働き方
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
            社会保険労務士（社労士）の求人数を公式サイトで確認したところ、<strong>マイナビ転職エージェントでは資格「社会保険労務士」に該当する公開求人が599件、リクルートエージェントの職種「社会保険労務士」は209件</strong>でした。マイナビ転職エージェントの社労士事務所の公開求人118件を集計すると、提示された年収の中央値は下限400万円・上限611.5万円で、年間休日120日以上の求人が95.8%を占めています。
          </p>
          <p className="text-xs text-text-muted mt-3">求人数と求人の内訳は2027年1月1日に各社の公式サイトで確認し、割合と中央値は当サイトが計算しました。口コミ・体験談は掲載していません。</p>
        </div>

        <h2>社労士の求人を扱う転職エージェントの求人数</h2>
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
              <tr className="border-b border-gray-100"><td className="p-3" rowSpan={2}><Link href="/review/mynavi/" className={link}>マイナビ転職エージェント</Link></td><td className={td}>599件</td><td className="p-3">資格「社会保険労務士」で検索した公開求人（<a href="https://mynavi-agent.jp/jobsearch/skill_1201004/result.php" target="_blank" rel="noopener noreferrer" className={link}>公式サイト</a>）。企業の人事・労務の求人を含む</td></tr>
              <tr className="border-b border-gray-100"><td className={td}>118件</td><td className="p-3">職種「社会保険労務士事務所」の公開求人（<a href="https://mynavi-agent.jp/jobsearch/job3_0537999/result.php" target="_blank" rel="noopener noreferrer" className={link}>公式サイト</a>）。別に非公開求人40件と表示</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3"><Link href="/review/recruit-agent/" className={link}>リクルートエージェント</Link></td><td className={td}>209件</td><td className="p-3">職種「社会保険労務士」の公開求人（<a href="https://www.r-agent.com/job_search/oc-consulting/omc-1100/" target="_blank" rel="noopener noreferrer" className={link}>公式サイト</a>）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">MS Agent</td><td className={td}>104件</td><td className="p-3">管理部門・士業に特化。「社会保険労務士」の求人検索結果（<a href="https://www.jmsc.co.jp/entry/sharoushi/" target="_blank" rel="noopener noreferrer" className={link}>公式サイト</a>）。別に非公開求人あり</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※いずれも2027年1月1日に、勤務地などを指定せずに確認した件数です。資格で検索した件数と職種で検索した件数では対象が異なるため、件数を単純には比べられません。</p>
        <p className="mb-10">職種で絞ると、総合型でも約100〜200件です。一方、資格「社会保険労務士」で検索すると企業の人事・労務の求人も含まれ、件数は約5倍になります。<strong>事務所で働くのか、企業の労務担当として働くのか</strong>を先に決めると、エージェントに希望を伝えやすくなります。</p>

        <h2>社労士事務所の公開求人118件の内訳</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[330px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">同じ求人に付いている職種</th>
                <th className={th}>件数</th>
                <th className="p-3 text-right rounded-tr-lg">割合</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">社会保険労務士事務所のみ</td><td className={td}>53件</td><td className={td}>44.9%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">労務・給与社保</td><td className={td}>26件</td><td className={td}>22.0%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">人事・組織コンサルタント</td><td className={td}>17件</td><td className={td}>14.4%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">その他（士業系専門職種）</td><td className={td}>12件</td><td className={td}>10.2%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※マイナビ転職エージェントの職種「社会保険労務士事務所」の公開求人118件（55社）を、2027年1月1日に当サイトがすべて集計しました。1つの求人に複数の職種が付くため、「のみ」以外の件数は重複を含みます。</p>
        <p className="mb-10">118件のうち、社労士事務所の職種だけが付いた求人は53件で、残りは給与計算などの労務実務や、人事制度のコンサルティングを兼ねる求人でした。勤務地は東京都が53件（44.9%）で、大阪府16件、広島県8件、神奈川県8件が続きます。求人には社労士法人のほか、税理士法人やコンサルティング会社のグループの事務所も含まれています。</p>

        <h2>社労士事務所の求人の年収：中央値は400万〜611.5万円</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[520px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">対象の求人</th>
                <th className={th}>年収の記載がある求人</th>
                <th className={th}>下限の中央値</th>
                <th className="p-3 text-right rounded-tr-lg">上限の中央値</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">社労士事務所の公開求人すべて</td><td className={td}>86件</td><td className={td}>400万円</td><td className={td}>611.5万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　うち社労士事務所のみの求人</td><td className={td}>35件</td><td className={td}>400万円</td><td className={td}>670万円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※118件のうち、年収の下限と上限が一覧に表示されていた86件の集計です。「年齢、経験、能力を考慮のうえ決定」とだけ記載された求人（24件）や月収で記載された求人は含みません。求人に提示された金額の幅であり、入社後の年収を示すものではありません。</p>
        <p className="mb-10">年収の下限は、400万円未満が34件（39.5%）、400万円台が29件、500万円台が13件、600万円以上が10件でした。上限が1,000万円以上の求人は12件（14.0%）で、求人名はすべて労務・人事のコンサルタントか、給与計算サービスのマネージャー職でした（うち5件は同じコンサルティング会社の地域別の募集）。事務所の求人は、提示額の幅が大きいため、面談で想定される担当業務と年収の関係を確認することが必要です。</p>

        <h2>社労士事務所の求人の働き方：在宅勤務の制度は47.5%</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[330px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">求人に付いている条件</th>
                <th className={th}>件数</th>
                <th className="p-3 text-right rounded-tr-lg">割合</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">年間休日120日以上</td><td className={td}>113件</td><td className={td}>95.8%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">在宅ワーク／リモートワーク（制度あり）</td><td className={td}>56件</td><td className={td}>47.5%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">残業月20時間以下</td><td className={td}>44件</td><td className={td}>37.3%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">業界未経験歓迎</td><td className={td}>32件</td><td className={td}>27.1%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">第二新卒歓迎</td><td className={td}>15件</td><td className={td}>12.7%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※マイナビ転職エージェントの求人一覧に表示される条件を、当サイトが118件すべてで数えました。条件が表示されていない求人にも、制度がある場合があります。</p>
        <p className="mb-10">「業界未経験歓迎」は別の業界からの応募を歓迎する表示で、<strong>社労士業務の実務が未経験でもよいという意味とは限りません</strong>。求人名に「未経験」の語を含む求人は9件（7.6%）でした。実務経験がない場合は、企業での給与計算・社会保険の手続きの経験や、資格の取得状況を具体的に伝えると、紹介を受けやすくなります。</p>

        <h2>社労士試験の合格者と登録者数</h2>
        <p className="mb-4">厚生労働省の発表によると、第58回社会保険労務士試験（令和8年8月23日実施）の受験者数は42,510人、合格者数は3,961人で、合格率は9.3%でした（前年は5.5%）。合格者の職業は会社員が61.9%と最も多く、無職11.1%、公務員8.0%が続きます。年齢は30歳代が31.4%、40歳代が28.2%でした。</p>
        <p className="mb-10">社労士として働くには、合格後に全国社会保険労務士会連合会の名簿への登録が必要で、登録には労働社会保険諸法令の事務に2年以上従事した経験か、厚生労働大臣が指定した講習の修了が求められます。令和8年8月31日時点の社会保険労務士の登録者数は47,407人です。合格者の多くが会社員であることから、<strong>企業に在籍したまま資格を取り、その後に事務所や労務部門へ移る</strong>流れが一般的と考えられます。</p>

        <h2>エージェントに伝えておきたいこと</h2>
        <ul className="mb-10">
          <li><strong>資格の状況</strong>：合格年度、登録の有無、登録に必要な実務経験や講習の状況を伝えます。</li>
          <li><strong>経験した手続きの範囲</strong>：給与計算、社会保険・労働保険の手続き、就業規則の作成、助成金の申請のうち、経験のあるものと担当した社数・人数を伝えます。</li>
          <li><strong>働く場所の希望</strong>：社労士事務所か、企業の人事・労務部門か、両方を検討するかを先に伝えると、紹介される求人の幅が変わります。</li>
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
          <li><Link href="/knowledge/houmu-agent/" className={link}>法務の転職エージェント</Link></li>
          <li><Link href="/knowledge/soumu-agent/" className={link}>総務の転職エージェント</Link></li>
          <li><Link href="/knowledge/bengoshi-agent/" className={link}>弁護士の転職エージェント</Link></li>
          <li><Link href="/review/mynavi/" className={link}>マイナビ転職エージェントはどんな転職エージェント？</Link></li>
          <li><Link href="/review/recruit-agent/" className={link}>リクルートエージェントの評判</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">求人の件数と内訳、社労士試験の資料は2027年1月1日に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
