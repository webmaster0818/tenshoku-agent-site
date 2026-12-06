import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/telework-demerit/" },
  title: "テレワークのデメリットは？働く人の56.0%が「同僚とのコミュニケーション」・企業の79.0%が「適した仕事がない」【公的調査で確認】",
  description:
    "テレワークのデメリットを公的調査で整理しました。働く人の回答は「同僚や部下とのコミュニケーションがとりにくい」56.0%が最多で、導入していない企業の79.0%は「適した仕事がない」と回答しています。費用負担・中抜け・長時間労働の扱いと、転職時の確認項目も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "テレワークのデメリットは？働く人と企業の回答を公的調査で確認",
    description: "厚生労働省・総務省・国土交通省の調査から、テレワークのデメリットと転職時の確認項目を整理しています。",
  },
};

const CHECKED = "2026年12月6日";
const link = "text-teal font-bold hover:underline";
const WP_URL = "https://www.mhlw.go.jp/wp/hakusyo/roudou/20/dl/20-1-2-2_02.pdf";
const SOUMU_URL = "https://www.soumu.go.jp/johotsusintokei/statistics/pdf/HR202500_002.pdf";
const MLIT7_URL = "https://www.mlit.go.jp/toshi/kankyo/content/001989230.pdf";
const MLIT6_URL = "https://www.mlit.go.jp/toshi/kankyo/content/001879091.pdf";
const GL_URL = "https://www.mhlw.go.jp/content/000759469.pdf";

// 令和2年版 労働経済の分析 第2-(2)-14図(2) テレワークのデメリット（労働者・複数回答・上位5項目）
const workerDemerits = [
  { k: "同僚や部下とのコミュニケーションがとりにくい", v: 56.0 },
  { k: "上司とのコミュニケーションがとりにくい", v: 54.4 },
  { k: "在宅勤務で可能な業務が限られている", v: 49.1 },
  { k: "ＯＡ機器が整っていない", v: 38.6 },
  { k: "家族がいるときに集中しづらい", v: 27.6 },
];
const workerMerits = [
  { k: "通勤時間を節約することができる", v: 89.1 },
  { k: "通勤による心身の負担が少ない", v: 82.4 },
  { k: "隙間時間などを有効活用することができる", v: 60.1 },
  { k: "急な仕事の依頼や余計な会話が減って、担当している業務に集中できる", v: 55.2 },
];

// 総務省 令和7年通信利用動向調査（企業編）図表4-8 テレワークを導入しない理由（導入予定もない企業・複数回答）R5/R6/R7
const reasons = [
  { k: "テレワークに適した仕事がないから", r5: 77.7, r6: 77.2, r7: 79.0 },
  { k: "業務の進行が難しいから", r5: 34.8, r6: 33.6, r7: 33.7 },
  { k: "情報漏えいが心配だから", r5: 14.0, r6: 12.8, r7: 16.8 },
  { k: "社内のコミュニケーションに支障があるから", r5: 15.1, r6: 16.3, r7: 16.3 },
  { k: "顧客など外部への対応に支障があるから", r5: 13.6, r6: 13.4, r7: 14.0 },
  { k: "文書の電子化が進んでいないから", r5: 13.0, r6: 12.2, r7: 9.0 },
  { k: "社員の評価が難しいから", r5: 6.5, r6: 9.6, r7: 8.4 },
  { k: "周囲の社員にしわ寄せがあるから", r5: 6.7, r6: 7.5, r7: 8.4 },
];

// 国土交通省 令和6年度テレワーク人口実態調査 2-6 実施頻度（直近1年間にテレワークを実施した雇用型テレワーカー n=5,645）
const freq = [
  { k: "週5〜7日", v: 16.7 },
  { k: "週4日", v: 9.0 },
  { k: "週3日", v: 11.2 },
  { k: "週2日", v: 14.9 },
  { k: "週1日", v: 15.3 },
  { k: "月1〜3日", v: 17.9 },
  { k: "年1〜11日", v: 15.1 },
];

// 転職時の確認項目（当サイト作成：各デメリットと、厚生労働省ガイドラインで就業規則等に定めることが望ましいとされる事項の対応）
const checks = [
  { d: "コミュニケーションがとりにくい", q: "出社日の決め方（週何日・誰が決めるか）、チームの定例やチャットの運用", g: "テレワークの可能日（労働者の希望、当番制、頻度等）を労使で話し合い、就業規則等に定めることが望ましいとされています。" },
  { d: "評価が見えにくい", q: "テレワーク時の評価方法、目標の示し方、出社の有無で評価が変わらないか", g: "時間外のメールに対応しなかったことや、出社していることを理由に評価に差をつけることは適切な人事評価とはいえないとされています。" },
  { d: "自宅の機器・通信費の負担", q: "PCの貸与、通信費・電気代の手当や実費精算の有無", g: "労働者に情報通信機器などを負担させる場合は、就業規則に規定しなければならないとされています（労働基準法第89条第5号）。" },
  { d: "仕事と私生活の境目があいまい", q: "中抜け時間の扱い、勤怠の記録方法、時間外のメール・チャットのルール", g: "中抜け時間は、休憩として終業時刻を繰り下げる・時間単位の年次有給休暇とするなど、あらかじめ就業規則等で定めることが重要とされています。" },
  { d: "長時間労働になりやすい", q: "時間外のシステムアクセス制限や、残業の事前申請の運用", g: "時間外のメール送付の抑制やシステムへのアクセス制限、長時間労働者への注意喚起などの手法が示されています。" },
  { d: "作業環境が整わない", q: "机・椅子・照明などの作業環境の確認方法、サテライトオフィスの利用可否", g: "自宅には事務所衛生基準規則などが一般には適用されないため、同等の環境となるよう事業者が教育・助言し、チェックリストで確認することが重要とされています。" },
];

const faq = [
  {
    q: "テレワークの一番のデメリットは何ですか？",
    a: "厚生労働省「令和2年版 労働経済の分析」で紹介されている労働者への調査（2020年）では、「同僚や部下とのコミュニケーションがとりにくい」が56.0%、「上司とのコミュニケーションがとりにくい」が54.4%で、コミュニケーションに関する回答が上位でした。次いで「在宅勤務で可能な業務が限られている」が49.1%です。",
  },
  {
    q: "企業がテレワークを導入しない理由は何ですか？",
    a: "総務省「令和7年通信利用動向調査」（常用雇用者100人以上の企業）では、導入しておらず導入予定もない企業の79.0%が「テレワークに適した仕事がないから」と回答しています。次いで「業務の進行が難しいから」33.7%、「情報漏えいが心配だから」16.8%、「社内のコミュニケーションに支障があるから」16.3%です。",
  },
  {
    q: "テレワークをしている人はどのくらいいますか？",
    a: "国土交通省「令和7年度テレワーク人口実態調査」では、雇用型就業者のうち直近1年間にテレワークを実施した人は16.8%で、前年度から1.2ポイント増えています。業種による差が大きく、雇用型テレワーカーの割合は情報通信業が74.1%、宿泊業・飲食業が6.0%です。",
  },
  {
    q: "在宅勤務の通信費や電気代は会社が負担しますか？",
    a: "法律で一律に決まってはいません。厚生労働省のテレワークガイドラインでは、費用負担の取扱いをあらかじめ労使で話し合い、就業規則等に定めることが望ましいとし、労働者に情報通信機器などを負担させる場合は就業規則への規定が必要としています。応募先の取扱いは、面接や内定時の労働条件の説明で確認してください。",
  },
  {
    q: "在宅勤務中のけがは労災になりますか？",
    a: "厚生労働省のテレワークガイドラインでは、事業主の支配下にあることによって生じたテレワーク中の災害は、業務上の災害として労災保険給付の対象になるとしています。ただし、私的行為など業務以外が原因のものは業務上の災害と認められません。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "厚生労働省「令和2年版 労働経済の分析」第Ⅱ部第2章第2節（第2-(2)-14図・三菱UFJリサーチ&コンサルティング「テレワークの労務管理等に関する実態調査」2020年）", url: WP_URL },
  { label: "総務省「令和7年通信利用動向調査報告書（企業編）」第4章 テレワーク", url: SOUMU_URL },
  { label: "国土交通省「令和7年度テレワーク人口実態調査－調査結果－」（令和8年3月）", url: MLIT7_URL },
  { label: "国土交通省「令和6年度テレワーク人口実態調査－調査結果－」（実施頻度・継続意向）", url: MLIT6_URL },
  { label: "厚生労働省「テレワークの適切な導入及び実施の推進のためのガイドライン」", url: GL_URL },
];

const thc = "p-3 text-right";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "テレワークのデメリット" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            テレワークのデメリットは？働く人と企業の回答を公的調査で確認
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "56.0%", l: "同僚や部下とのコミュニケーションがとりにくい（労働者・2020年）" },
              { v: "79.0%", l: "「適した仕事がない」（導入予定のない企業・令和7年）" },
              { v: "50.1%", l: "テレワークを導入している企業（100人以上・令和7年）" },
              { v: "16.8%", l: "直近1年間にテレワークをした雇用者（令和7年度）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            働く人が挙げるテレワークのデメリットは、<strong>「同僚や部下とのコミュニケーションがとりにくい」（56.0%）と「上司とのコミュニケーションがとりにくい」（54.4%）が上位</strong>で、「在宅勤務で可能な業務が限られている」（49.1%）、「ＯＡ機器が整っていない」（38.6%）が続きます（厚生労働省「令和2年版 労働経済の分析」・2020年の調査）。
            企業側では、導入していない企業の79.0%が「テレワークに適した仕事がないから」と回答しています（総務省「令和7年通信利用動向調査」）。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            一方で、同じ労働者調査では89.1%が「通勤時間を節約できる」ことをメリットに挙げています。デメリットの多くは、費用負担・評価・勤怠の扱いなど会社のルールで軽くなるため、転職では制度の有無だけでなく運用まで確認することが大切です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に、厚生労働省・総務省・国土交通省の原資料で数値を確認しています。働く人のデメリットの調査は2020年（コロナ禍の初期）に行われたもので、現在の状況とは異なる可能性があります。
          </p>
        </div>

        <h2>働く人が感じるテレワークのデメリット</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">デメリット（上位5項目）</th>
                <th className="p-3 text-right rounded-tr-lg">回答割合</th>
              </tr>
            </thead>
            <tbody>
              {workerDemerits.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{x.v.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「令和2年版 労働経済の分析」第2-(2)-14図。三菱UFJリサーチ&コンサルティング「テレワークの労務管理等に関する実態調査」（2020年・厚生労働省委託）の労働者調査、複数回答。白書の本文で割合が示されている上位5項目を掲載しています。</p>
        <p className="mb-4">
          上位2項目はいずれもコミュニケーションに関するもので、部下・同僚との意思疎通（56.0%）と上司との意思疎通（54.4%）がほぼ同じ割合です。3位の「在宅勤務で可能な業務が限られている」（49.1%）は仕事の性質、4位・5位の「ＯＡ機器が整っていない」「家族がいるときに集中しづらい」は自宅の環境に関するものです。
        </p>
        <p className="mb-10">
          同じ調査のメリットは「通勤時間を節約することができる」89.1%、「通勤による心身の負担が少ない」82.4%、「隙間時間などを有効活用することができる」60.1%、「急な仕事の依頼や余計な会話が減って、担当している業務に集中できる」55.2%です。
          「余計な会話が減って集中できる」というメリットと「コミュニケーションがとりにくい」というデメリットは表裏の関係にあり、どちらを重く感じるかは職種や立場によって異なると考えられます。
        </p>

        <h2>企業がテレワークを導入しない理由</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">理由（複数回答）</th>
                <th className={thc}>令和5年</th>
                <th className={thc}>令和6年</th>
                <th className="p-3 text-right rounded-tr-lg">令和7年</th>
              </tr>
            </thead>
            <tbody>
              {reasons.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{x.r5.toFixed(1)}%</td>
                  <td className={thc}>{x.r6.toFixed(1)}%</td>
                  <td className={thc}>{x.r7.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※総務省「令和7年通信利用動向調査報告書（企業編）」図表4-8。常用雇用者100人以上の企業のうち、テレワークを導入しておらず具体的な導入予定もない企業（令和7年 n=1,033）。回答割合8%以上の項目を掲載しています。</p>
        <p className="mb-10">
          「適した仕事がない」は3年続けて8割近くを占めます。令和7年は「情報漏えいが心配だから」が前年より4.0ポイント増えた一方、「文書の電子化が進んでいないから」は3.2ポイント減りました（当サイト計算）。
          働く人の調査で上位だったコミュニケーションの問題は、企業側でも16.3%が導入しない理由に挙げています。
        </p>

        <h2>導入している企業でも利用者は一部にとどまる</h2>
        <p className="mb-4">
          総務省の同じ調査では、テレワークを導入している企業は50.1%（前年47.3%）です。産業別では情報通信業92.8%・金融・保険業81.9%、従業者規模別では2,000人以上の企業で81.2%と高くなっています。
        </p>
        <p className="mb-4">
          ただし、導入企業のうち、テレワークを利用している従業者が「5%未満」の企業が40.2%で最も多く、「80%以上」は10.0%です（図表4-5）。
          導入率50.1%に「5%未満」の40.2%を掛けると、<strong>調査対象の企業全体の約20%は「制度はあるが利用者が5%未満」</strong>という計算になります（当サイト計算）。求人票に「テレワーク可」とあっても、実際に使えるかは部署や職種によって異なる点に注意が必要です。
        </p>
        <p className="mb-10">
          なお、導入企業の82.8%は「非常に効果があった」（21.3%）または「ある程度効果があった」（61.5%）と回答しており、「マイナスの効果があった」は0.7%です（図表4-7）。
        </p>

        <h2>テレワークをしている人の割合と頻度</h2>
        <p className="mb-4">
          国土交通省「令和7年度テレワーク人口実態調査」（令和7年10月・有効回答40,000人）では、雇用型就業者のうち直近1年間にテレワークを実施した人は16.8%（前年度比1.2ポイント増）、これまでに実施したことがある人は25.2%です。
          業種別の雇用型テレワーカーの割合は、情報通信業74.1%・学術研究，専門・技術サービス業54.0%に対し、医療・福祉6.4%・宿泊業・飲食業6.0%と大きな差があります。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">テレワークの頻度</th>
                <th className="p-3 text-right rounded-tr-lg">割合</th>
              </tr>
            </thead>
            <tbody>
              {freq.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{x.v.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※国土交通省「令和6年度テレワーク人口実態調査」2-6。直近1年間にテレワークを実施した雇用型テレワーカー（n=5,645）。月1〜3日は月3日3.3%・月2日5.4%・月1日9.2%の合計です（当サイト計算）。</p>
        <p className="mb-10">
          週5日以上のいわゆるフルリモートは16.7%で、週1〜4日が合わせて50.4%と半数を占めます（当サイト計算）。出社と組み合わせる働き方が中心のため、コミュニケーションのデメリットは出社日の使い方で補われている面もあると考えられます。
          同じ調査では、直近1年間にテレワークを実施した人の79.7%が今後も続けたいと回答しています。
        </p>

        <h2>制度面で注意したいデメリットと転職時の確認項目</h2>
        <p className="mb-4">
          厚生労働省の「テレワークの適切な導入及び実施の推進のためのガイドライン」では、費用負担・人事評価・中抜け時間・長時間労働・作業環境などについて、あらかじめルールを定めることが望ましいとしています。
          働く人が感じるデメリットとガイドラインの記載を対応させ、転職時に確認したい項目を当サイトで整理しました。
        </p>
        <div className="space-y-4 mb-4">
          {checks.map((x) => (
            <div key={x.d} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-1 text-sm">{x.d}</h3>
              <p className="text-sm text-text-secondary leading-relaxed"><strong>確認すること：</strong>{x.q}</p>
              <p className="text-xs text-text-muted leading-relaxed mt-1">ガイドラインの記載：{x.g}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          また、ガイドラインでは、事業主の支配下にあることによって生じたテレワーク中の災害は労災保険給付の対象になるとしています（私的行為など業務以外が原因のものは除く）。
          求人票の「テレワーク可」だけでは運用が分からないため、面接や内定時の労働条件の説明で、上の項目を具体的に確認することをおすすめします。
          面接での聞き方に迷う場合は、<Link href="/review/" className={link}>転職エージェント</Link>を通じて応募先の運用を確認する方法もあります。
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
          <li><Link href="/knowledge/it-kigyo-miwakekata/" className={link}>入ってはいけないIT企業の見分け方</Link></li>
          <li><Link href="/knowledge/zangyo-average/" className={link}>残業時間の平均</Link></li>
          <li><Link href="/knowledge/annual-holidays-130/" className={link}>年間休日130日</Link></li>
          <li><Link href="/review/en-agent/" className={link}>エン エージェントの評判</Link></li>
          <li><Link href="/knowledge/freelance-engineer-yametoke/" className={link}>フリーランスエンジニアはやめとけと言われる理由</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
