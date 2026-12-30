import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/joushi-atari-ga-tsuyoi/" },
  title: "上司の当たりが強いと感じるとき｜指導とパワハラの境目を厚労省の指針で確認・行為者は「上司」が65.7%",
  description:
    "上司の当たりが強いと感じるときに、業務上の指導とパワハラの違いを厚生労働省の指針の例で確認できます。自分だけに厳しい場合の記録のしかた、会社の対応の調査結果、相談先も整理しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "上司の当たりが強いと感じるとき：指導とパワハラの境目",
    description: "厚生労働省の指針の例、実態調査の数値、相談する順番を整理しています。",
  },
};

const CHECKED = "2026年12月31日";
const link = "text-teal font-bold hover:underline";

const faqData = [
  {
    q: "上司の当たりが強いのはパワハラですか？",
    a: "それだけでは決まりません。厚生労働省の指針では、業務上必要かつ相当な範囲で行われる指導はパワハラに当たらないとされています。人格を否定する言動、必要以上に長時間の厳しい叱責の繰り返し、ほかの人の前での大声での威圧的な叱責の繰り返しは、パワハラに当たると考えられる例に挙げられています。",
  },
  {
    q: "自分だけに厳しい場合はどう考えればよいですか？",
    a: "同じミスをした人への対応や、仕事の割り振り、情報の共有に差があるかを日付とともに記録してください。一人だけを仕事から外す、無視して孤立させるといった対応は、指針では「人間関係からの切り離し」として扱われます。",
  },
  {
    q: "会社に相談すると立場が悪くなりませんか？",
    a: "労働施策総合推進法 第31条第2項は、相談したことを理由とする解雇その他の不利益な取扱いを禁止しています。一方、実態調査では、勤務先がパワハラを認識した後に不利益な取扱いを受けたと答えた人が6.1%いました。相談した日時と相手、回答の内容を残しておくことをおすすめします。",
  },
  {
    q: "相談しても変わらない場合はどうすればよいですか？",
    a: "総合労働相談コーナーでは、都道府県労働局長による助言・指導や、紛争調整委員会によるあっせん、パワハラに関する紛争解決の制度の案内を受けられます。並行して、異動の希望や転職の準備を進める方法もあります。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "厚生労働省 パワハラ防止指針（令和2年厚生労働省告示第5号）", url: "https://www.mhlw.go.jp/content/11900000/000605661.pdf" },
  { label: "厚生労働省 令和5年度 職場のハラスメントに関する実態調査 報告書（図表149・153・160・177）", url: "https://www.mhlw.go.jp/content/11910000/001541317.pdf" },
  { label: "e-Gov法令検索 労働施策総合推進法（第31条）", url: "https://laws.e-gov.go.jp/law/341AC0000000132" },
  { label: "厚生労働省 令和7年度 個別労働紛争解決制度の施行状況", url: "https://www.mhlw.go.jp/content/11909000/001719720.pdf" },
  { label: "厚生労働省 総合労働相談コーナーのご案内", url: "https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "上司の当たりが強いと感じるとき" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            上司の当たりが強いと感じるとき｜指導とパワハラの境目と相談の順番
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "65.7%", l: "パワハラの行為者が上司（役員以外）だった割合" },
              { v: "61.1%", l: "仕事に対する意欲が減退した人" },
              { v: "53.2%", l: "勤務先が認識した後、特に何もしなかった" },
              { v: "55,614件", l: "いじめ・嫌がらせの相談（令和7年度）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            上司の当たりが強いと感じる場合は、<strong>業務上必要な範囲の注意か、人格の否定や必要以上の叱責の繰り返しか</strong>を分けて考えます。厚生労働省の指針では、前者はパワハラに当たらず、後者は当たると考えられる例に挙げられています。まず日付と言葉を記録し、上司より上の役職者や人事、社内の窓口、社外の総合労働相談コーナーの順に相談先を検討してください。
          </p>
          <p className="text-xs text-text-muted mt-3">指針・法令・調査結果は{CHECKED}に公表資料で確認しました。個別の言動がパワハラに当たるかどうかを当サイトが判定するものではありません。体験談は掲載していません。</p>
        </div>

        <h2>強い注意とパワハラの境目：指針が挙げる例</h2>
        <p className="mb-4">
          パワハラは、①優越的な関係を背景とした言動で、②業務上必要かつ相当な範囲を超え、③労働者の就業環境が害されるもの、の3つをすべて満たすものをいいます。上司からの言動は①に当たりやすいため、②の範囲を超えているかどうかが主な判断の分かれ目になります。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className="p-3 text-left rounded-tr-lg">指針が挙げる「精神的な攻撃」の例</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">当たる例</td><td className="p-3">人格を否定するような言動を行う</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">当たる例</td><td className="p-3">業務の遂行に関する必要以上に長時間にわたる厳しい叱責を繰り返す</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">当たる例</td><td className="p-3">ほかの労働者の前で、大声で威圧的に叱責することを繰り返す</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">当たる例</td><td className="p-3">能力を否定し、罵倒するような内容のメールを、本人を含む複数の人に送る</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">当たらない例</td><td className="p-3">遅刻など社会的ルールを欠いた言動があり、再三注意しても改善されない人に、一定程度強く注意をする</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">当たらない例</td><td className="p-3">会社の業務の内容や性質等に照らして重大な問題行動を行った人に、一定程度強く注意をする</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「パワハラ防止指針」（令和2年厚生労働省告示第5号）の「精神的な攻撃」の例を要約しました（{CHECKED}確認）。例は限定されたものではなく、個別の事情によって判断が異なる場合があります。</p>
        <p className="mb-10">
          指針は、言動の目的、経緯や状況、頻度・継続性、本人の心身の状況、行為者との関係などを総合的に考慮するとしています。「当たりが強い」と感じる言動でも、業務上必要で相当な範囲の指導であればパワハラには当たりません。反対に、業務の指導がきっかけでも、人格の否定や必要以上の繰り返しがあれば当たる可能性があります。
        </p>
        <h2>自分だけに当たりが強いと感じるときの整理のしかた</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">確認すること</th>
                <th className="p-3 text-left rounded-tr-lg">記録する内容</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">何について言われたか</td><td className="p-3">業務上の指摘か、性格・容姿・私生活など業務に関係のないことか</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">どのように言われたか</td><td className="p-3">言葉そのもの、声の大きさ、時間の長さ、メールやチャットの文面</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">どこで、誰の前で言われたか</td><td className="p-3">個別の場か、ほかの人の前か。その場にいた人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">どのくらい続いているか</td><td className="p-3">日付と回数。同じ件での繰り返しか</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">ほかの人への対応との違い</td><td className="p-3">同じミスをした人への対応、仕事の割り振り、情報の共有に差があるか</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          この整理は、指針が判断の要素として挙げる「目的・経緯・態様・頻度・継続性」に沿って当サイトが作成しました。業務上の指摘が中心であれば、求められている水準と期限を上司に確認することで改善する場合があります。業務に関係のない言動や、人前での叱責の繰り返しが中心であれば、次の相談先の利用を検討してください。
        </p>
        <h2>パワハラの行為者は「上司」が65.7%、会社が特に何もしなかった例は53.2%</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">パワハラを行った人（複数回答）</th>
                <th className="p-3 text-right rounded-tr-lg">割合</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">上司（役員以外）</td><td className="p-3 text-right whitespace-nowrap">65.7%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">会社の幹部（役員）</td><td className="p-3 text-right whitespace-nowrap">24.7%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">同僚</td><td className="p-3 text-right whitespace-nowrap">20.2%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">派遣元・出向元の従業員・役員</td><td className="p-3 text-right whitespace-nowrap">6.9%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">部下</td><td className="p-3 text-right whitespace-nowrap">3.6%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「令和5年度 職場のハラスメントに関する実態調査」報告書 図表149（過去3年間にパワハラを受けたと回答した1,546人）。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">心身への影響（複数回答）</th>
                <th className="p-3 text-right rounded-tr-lg">割合</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">怒りや不満、不安などを感じた</td><td className="p-3 text-right whitespace-nowrap">68.5%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">仕事に対する意欲が減退した</td><td className="p-3 text-right whitespace-nowrap">61.1%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">職場でのコミュニケーションが減った</td><td className="p-3 text-right whitespace-nowrap">36.3%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">眠れなくなった</td><td className="p-3 text-right whitespace-nowrap">25.0%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">会社を休むことが増えた</td><td className="p-3 text-right whitespace-nowrap">11.7%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">通院したり服薬をした</td><td className="p-3 text-right whitespace-nowrap">10.7%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※同 図表153（1,546人）。</p>
        <p className="mb-10">
          パワハラを勤務先が認識していたと答えた573人に、その後の対応を尋ねた結果では、「特に何もしなかった」が53.2%で最も多く、「要望を聞いたり、問題を解決するために相談にのってくれた」は24.4%、「行為者に事実確認を行った」は12.2%でした（同 図表177）。社内に伝えても動きがない場合に備え、社外の相談先も把握しておくことをおすすめします。
        </p>
        <h2>相談する順番と、会社に求められる対応</h2>
        <ul className="mb-10">
          <li><strong>上司より上の役職者・人事・社内の相談窓口</strong>：事業主には、相談に応じて適切に対応する体制を整える義務があります（労働施策総合推進法 第31条第1項）。相談したことを理由とする解雇などの不利益な取扱いは、同条第2項で禁止されています。</li>
          <li><strong>総合労働相談コーナー</strong>：都道府県労働局や労働基準監督署などにある、労働問題全般の相談窓口です。令和7年度の民事上の個別労働関係紛争の相談では「いじめ・嫌がらせ」が55,614件で、14年連続で最も多い内容でした（パワハラとして扱う相談は別に集計されています）。</li>
          <li><strong>医療機関</strong>：眠れない、出勤できないなどの影響が出ている場合は、記録や相談より受診を優先してください。</li>
          <li><strong>異動または転職</strong>：調査では、パワハラを受けた後に「会社を退職した」人が14.9%でした。異動の希望を出す方法は<Link href="/knowledge/busho-ido-shitai/" className={link}>部署異動をしたいとき</Link>にまとめています。</li>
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
          <li><Link href="/knowledge/shokuba-waruguchi/" className={link}>職場で悪口が聞こえるときの対処法</Link></li>
          <li><Link href="/knowledge/shigoto-hosareru/" className={link}>仕事を干されたときに確認すること</Link></li>
          <li><Link href="/knowledge/busho-ido-shitai/" className={link}>部署異動をしたいとき</Link></li>
          <li><Link href="/knowledge/tenshoku-nenshu-agaru/" className={link}>転職で年収は上がるのか</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url + s.label}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
