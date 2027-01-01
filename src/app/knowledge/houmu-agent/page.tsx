import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/houmu-agent/" },
  title: "法務の転職エージェント6社を公式サイトの法務求人数で比較【2026年12月】企業の法務部門の56.7%が中途採用を方針に",
  description:
    "企業の法務担当者向けに、法務の求人を扱う転職エージェント6社の公開求人数と許可番号を各社の公式サイトで確認しました（2026年12月14日）。経営法友会の法務部門実態調査で見る中途採用の状況、ビジネス実務法務検定の合格率、賃金統計での法務担当者の区分も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "法務の転職エージェント6社を公式サイトの法務求人数で比較【2026年12月】",
    description: "法務担当者の求人を扱う6社の公開求人数・許可番号と、法務部門の中途採用の状況を公的資料で整理しています。",
  },
};

const CHECKED = "2026年12月14日";
const link = "text-teal font-bold hover:underline";
const thc = "p-3 text-right";

// 各社公式サイトの「法務」職種の求人検索結果（2026年12月14日確認）
const AGENTS = [
  { name: "doda", company: "パーソルキャリア株式会社", license: "13-ユ-304785", jobs: "2,290件", note: "職種「法務」（総務・法務・知財・内部監査の内訳）。うちエージェントサービスの求人2,275件", url: "https://doda.jp/DodaFront/View/JobSearchList/j_oc__020313S/", review: "/review/doda/" },
  { name: "JACリクルートメント", company: "株式会社ジェイエイシーリクルートメント", license: "13－ユ－010227", jobs: "1,412件", note: "「法務・知財」の合計（法務だけの区分なし）", url: "https://www.jac-recruitment.jp/search/legal/", review: "/review/jac/" },
  { name: "MS Agent", company: "株式会社MS-Japan", license: "13-ユ-307066", jobs: "1,317件", note: "職種「法務」。ほかに非公開求人あり（件数の記載なし）", url: "https://www.jmsc.co.jp/entry/legal/", review: "" },
  { name: "リクルートエージェント", company: "株式会社インディードリクルートパートナーズ", license: "13-ユ-317880", jobs: "867件以上", note: "職種「法務」。表示は「以上」付きの概数", url: "https://www.r-agent.com/job_search/oc-corporatestaff/omc-1034/osc-10081/", review: "/review/recruit-agent/" },
  { name: "リーガルジョブボード", company: "株式会社WILLCO", license: "13-ユ-305692", jobs: "599件", note: "「法務の求人検索」の該当求人件数（弁護士向けとは別の検索）", url: "https://legal-job-board.com/legal-officer/job_offers", review: "" },
  { name: "NO-LIMIT（ノーリミット）", company: "株式会社アシロ", license: "13-ユ-313782", jobs: "499件", note: "「法務の求人情報499件を掲載（法務の非公開求人500件以上）」", url: "https://no-limit.careers/houmu/", review: "" },
];

// 経営法友会「第12次 法務部門実態調査」（2020年実施）問38 採用方針（複数回答）
const POLICY = [
  { k: "中途採用", v: ["18.4%", "41.9%", "47.5%", "46.8%", "56.7%"] },
  { k: "他部門からの異動", v: ["54.2%", "47.5%", "45.9%", "38.4%", "37.4%"] },
  { k: "新卒", v: ["46.3%", "47.5%", "39.1%", "31.7%", "39.5%"] },
  { k: "実務経験のある弁護士", v: ["—", "—", "4.8%", "13.6%", "22.1%"] },
];

const faqData = [
  {
    q: "法務の求人が多い転職エージェントはどこですか？",
    a: "2026年12月14日に各社の公式サイトで職種「法務」の求人を検索したところ、doda 2,290件、JACリクルートメント 1,412件（法務・知財の合計）、MS Agent 1,317件、リクルートエージェント 867件以上、リーガルジョブボード 599件、NO-LIMIT 499件でした。検索の区分や数え方は各社で異なるため、件数は目安です。",
  },
  {
    q: "弁護士資格がなくても法務に転職できますか？",
    a: "経営法友会の第12次法務部門実態調査（2020年・1,233社回答）では、法務担当者9,001人のうち弁護士は1,048人（11.6%）でした。中途採用で入った法務担当者は2,698人（30.0%）で、771社（67.2%）に在籍しています。求人ごとに必須条件は異なりますが、法務担当者の多くは弁護士以外の社員です。",
  },
  {
    q: "企業の法務部門は中途採用をしていますか？",
    a: "同じ調査で法務担当者の採用方針（複数回答）に「中途採用」を挙げた企業は56.7%で、第8次調査の18.4%から上がっています。「他部門からの異動」は37.4%、「新卒」は39.5%でした（法務省 法曹養成制度改革連絡協議会 第18回 資料4）。",
  },
  {
    q: "法務の転職に役立つ資格はありますか？",
    a: "公的な検定として、東京商工会議所のビジネス実務法務検定試験があります。2026年度の合格率は2級39.3%、3級61.6%（実受験者に対する割合）、2025年度の1級は9.2%でした。知的財産分野では国家試験の知的財産管理技能検定があり、技能士は2026年8月現在で156,879人です。資格の有無を応募の必須条件にするかは求人ごとに異なります。",
  },
  {
    q: "企業の法務担当者の年収は統計でわかりますか？",
    a: "賃金構造基本統計調査では、法務係事務員は「その他の一般事務従事者」に分類され、法務担当者だけの値はありません（厚生労働省 令和8年 職種早見表）。「法務従事者」は弁護士・弁理士・司法書士などの区分です。参考として、令和7年の「その他の一般事務従事者」の年収の目安は約498.3万円（企業規模1,000人以上は約559.8万円）でした（当サイト計算）。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
};

const sources = [
  ...AGENTS.map((a) => ({ label: `${a.name} 法務の求人検索結果`, url: a.url })),
  { label: "パーソルキャリア 会社概要（許可番号）", url: "https://www.persol-career.co.jp/corporate/overview/" },
  { label: "JACグループ 会社概要（許可番号）", url: "https://www.jacgroup.com/jp/about/corporate-outline.html" },
  { label: "MS-Japan 会社概要（許可番号）", url: "https://company.jmsc.co.jp/about/outline/" },
  { label: "アシロ NO-LIMIT 運営会社（許可番号）", url: "https://no-limit.careers/company/" },
  { label: "厚生労働省 人材サービス総合サイト（許可番号の照合）", url: "https://jinzai.hellowork.mhlw.go.jp/" },
  { label: "法務省 法曹養成制度改革連絡協議会 第18回 資料4（経営法友会「第12次法務部門実態調査」）", url: "https://www.moj.go.jp/content/001376719.pdf" },
  { label: "文部科学省 法曹養成制度改革連絡協議会 第18回 議事要旨", url: "https://www.mext.go.jp/b_menu/shingi/chousa/koutou/071/gijiroku/1418729_00008.htm" },
  { label: "東京商工会議所 ビジネス実務法務検定試験 データ", url: "https://kentei.tokyo-cci.or.jp/houmu/about/data.html" },
  { label: "知的財産教育協会 知的財産管理技能検定 第54回 試験結果データ", url: "https://www.kentei-info-ip-edu.org/library/pdf/kekka_data260712.pdf" },
  { label: "知的財産教育協会 知的財産管理技能士数（2026年8月現在）", url: "https://www.kentei-info-ip-edu.org/library/pdf/ginoushisuu08.pdf" },
  { label: "厚生労働省 令和8年 賃金構造基本統計調査 業種別主な職種早見表", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/detail/dl/20260626-detail-03.pdf" },
  { label: "e-Stat 令和7年 賃金構造基本統計調査 一般労働者 職種 第1表", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "法務の転職エージェント" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            法務の転職エージェント6社を公式サイトの法務求人数で比較【2026年12月】企業の法務部門の56.7%が中途採用を方針に
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "2,290件", l: "doda の法務求人（6社で最多）" },
              { v: "56.7%", l: "採用方針に中途採用を挙げた法務部門（2020年）" },
              { v: "11.6%", l: "法務担当者に占める弁護士（2020年）" },
              { v: "39.3%", l: "ビジネス実務法務検定2級の合格率（2026年度）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            企業の法務担当者の求人は、総合型の転職エージェントと、管理部門・法務に特化したエージェントの両方が扱っています。各社の公式サイトで職種「法務」の求人を検索すると、<strong>doda 2,290件、JACリクルートメント 1,412件、MS Agent 1,317件</strong>などでした（{CHECKED}確認）。
            経営法友会の調査では、法務担当者の採用方針に中途採用を挙げた企業は56.7%で、法務担当者のうち弁護士は11.6%です。弁護士資格のない方の転職先としても法務部門の中途採用は広がっています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に各社の公式サイト、厚生労働省・法務省・文部科学省の公表資料、検定実施団体の公表データで確認した内容です。口コミや利用者の体験談は掲載していません。
          </p>
        </div>

        <h2>法務の転職エージェント6社の比較（公開求人数の多い順）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">サービス（運営会社）</th>
                <th className={thc}>法務の公開求人</th>
                <th className="p-3 text-left">件数の数え方</th>
                <th className="p-3 text-left rounded-tr-lg">有料職業紹介の許可番号</th>
              </tr>
            </thead>
            <tbody>
              {AGENTS.map((a) => (
                <tr key={a.name} className="border-b border-gray-100">
                  <td className="p-3">
                    {a.review ? <Link href={a.review} className={link}>{a.name}</Link> : <span className="font-bold text-navy">{a.name}</span>}
                    <span className="block text-xs text-text-muted">{a.company}</span>
                  </td>
                  <td className="p-3 text-right whitespace-nowrap">{a.jobs}</td>
                  <td className="p-3">{a.note}</td>
                  <td className="p-3 whitespace-nowrap">{a.license}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※各社公式サイトの求人検索で職種「法務」を指定した結果（{CHECKED}確認）。勤務地などの条件は指定していません。許可番号はパーソルキャリア・ジェイエイシーリクルートメント・MS-Japan・アシロは{CHECKED}に各社の会社概要で確認しました。WILLCOは2026年12月4日、インディードリクルートパートナーズは2026年11月27日に厚生労働省 人材サービス総合サイトで当サイトが照合した番号です。求人は日々入れ替わります。
        </p>
        <p className="mb-4">
          件数が最も多いのはdodaで、総合型のサービスです。JACリクルートメントは法務と知財をまとめて数えているため、法務だけの件数はこれより少なくなります。MS Agentは管理部門（経理・人事・法務など）に特化したサービスで、法務の公開求人は1,317件でした。
          企業の求人では、法務の実務経験の年数を必須条件にする例があります。たとえば<Link href="/company/gree/" className={link}>グリーホールディングス</Link>の事業法務スタッフの求人は「企業法務に関する実務経験（目安５年以上）」を必須としています（{CHECKED}確認）。
          リーガルジョブボードとNO-LIMITは法務・弁護士の求人に特化したサービスで、件数は総合型より少ないものの、契約法務・コンプライアンスなど業務内容で絞り込める検索画面があります（リーガルジョブボード）。
        </p>
        <p className="mb-10">
          NO-LIMITのページでは、非公開求人の件数が見出しでは「500件以上」、検索結果の欄では「600件以上」と、同じページ内で異なる表記になっていました。リクルートエージェントの件数は「867件以上」と概数で表示されます。
          弁護士の方の転職は<Link href="/knowledge/bengoshi-agent/" className={link}>弁護士の転職エージェント</Link>で別に比較しています。年収800万円以上の管理職の求人を探す場合は<Link href="/type/high-class/" className={link}>ハイクラス転職エージェントの比較</Link>もご覧ください。年収840万円（月収70万円）の手取りは<Link href="/knowledge/gesshu-70man-tedori/" className={link}>月収70万円の手取り</Link>で試算しています。
        </p>

        <h2>企業の法務部門は中途採用を増やしている（経営法友会の実態調査）</h2>
        <p>
          企業の法務部門の団体である経営法友会は、5年ごとに「法務部門実態調査」を行っています。第12次調査（2020年8月〜11月・5,171社に送付し1,233社が回答・回収率23.8%）の結果は、法務省の法曹養成制度改革連絡協議会（第18回）の資料4として公開されています。
        </p>
        <div className="overflow-x-auto mb-4 mt-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">法務担当者の採用方針（複数回答）</th>
                <th className={thc}>第8次</th>
                <th className={thc}>第9次</th>
                <th className={thc}>第10次</th>
                <th className={thc}>第11次</th>
                <th className="p-3 text-right rounded-tr-lg">第12次（2020年）</th>
              </tr>
            </thead>
            <tbody>
              {POLICY.map((p) => (
                <tr key={p.k} className={`border-b border-gray-100 ${p.k === "中途採用" ? "bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3">{p.k}</td>
                  {p.v.map((v, i) => (
                    <td key={i} className={thc}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※経営法友会「第12次 法務部門実態調査」問38（法務省 法曹養成制度改革連絡協議会 第18回 資料4・{CHECKED}確認）。主な選択肢のみ掲載しています。調査は約5年ごとで、第8次は2000年前後の調査です。
        </p>
        <p className="mb-4">
          同じ調査では、法務担当者（補助者を除く）9,001人のうち、中途採用で入った人が2,698人（30.0%）、弁護士が1,048人（11.6%）、法科大学院修了者が634人（7.0%）でした。中途採用者が在籍する企業は771社（67.2%）です。
          1社あたりの法務担当者は5年前の平均7.2名から8.5名に増えており、資料では「1社平均1.2名の増員」とまとめられています。
        </p>
        <p className="mb-10">
          この調査は2020年時点のもので、次の第13次調査の結果は会員向けの中間報告のみが公表されています（{CHECKED}時点）。最新の求人の状況は、上の各社の求人数で確認するのが確実です。
        </p>

        <h2>法務担当者の転職で確認される資格（公的データ）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">試験・回</th>
                <th className={thc}>受験者数</th>
                <th className={thc}>実受験者数</th>
                <th className={thc}>合格者数</th>
                <th className="p-3 text-right rounded-tr-lg">合格率</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">ビジネス実務法務検定 2級（2026年度合計）</td><td className={thc}>16,407人</td><td className={thc}>13,971人</td><td className={thc}>5,492人</td><td className={thc}>39.3%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">ビジネス実務法務検定 3級（2026年度合計）</td><td className={thc}>21,973人</td><td className={thc}>19,673人</td><td className={thc}>12,122人</td><td className={thc}>61.6%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">ビジネス実務法務検定 1級（2025年度・第58回）</td><td className={thc}>662人</td><td className={thc}>521人</td><td className={thc}>48人</td><td className={thc}>9.2%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※東京商工会議所 ビジネス実務法務検定試験 データ（{CHECKED}確認）。合格率は実受験者数に対する割合です。2026年12月6日実施の1級の結果は未掲載でした。
        </p>
        <p className="mb-10">
          知的財産を扱う法務・知財部門では、国家試験の知的財産管理技能検定も示されることがあります。第54回（2026年7月）の申込者は合計11,544人、合格者は6,247人で、技能士の累計は2026年8月現在で156,879人（2級51,156人・3級102,800人など）です（知的財産教育協会）。
          資格は必須条件ではない求人も多いため、応募先の求人票で必須条件と歓迎条件を分けて確認してください。
        </p>

        <h2>統計で見る法務担当者の年収の扱い</h2>
        <p className="mb-10">
          厚生労働省の賃金構造基本統計調査では、「法務係事務員」は「その他の一般事務従事者」に分類され、「法務従事者」は弁護士・弁理士・司法書士・土地家屋調査士の区分です（令和8年 業種別主な職種早見表）。そのため、企業の法務担当者だけの平均年収は統計からは出せません。
          参考として、令和7年の「その他の一般事務従事者」（企業規模10人以上・男女計・平均44.0歳）の所定内給与額は月331.8千円、年間賞与その他特別給与額は1,001.5千円で、年収の目安は約498.3万円（企業規模1,000人以上は約559.8万円）です（当サイト計算）。
          この区分には法務以外の一般事務も含まれるため、法務の求人の年収は各社の求人票で確認してください。年収500万円前後の手取りは<Link href="/knowledge/tedori-500man/" className={link}>年収500万円の手取り</Link>で試算しています。
        </p>

        <h2>よくある質問</h2>
        <div className="mb-10">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/knowledge/keiei-kikaku-agent/" className={link}>経営企画の転職エージェント（公開求人1,262件の集計）</Link></li>
          <li><Link href="/knowledge/bengoshi-agent/" className={link}>弁護士の転職エージェント</Link></li>
          <li><Link href="/knowledge/sharoushi-agent/" className={link}>社労士の転職エージェント（社労士事務所の公開求人118件の集計）</Link></li>
          <li><Link href="/knowledge/soumu-agent/" className={link}>総務の転職エージェント（3社の総務の公開求人数）</Link></li>
          <li><Link href="/knowledge/bizhou-kentei-tenshoku/" className={link}>ビジネス実務法務検定と転職（受験者の職種・合格率）</Link></li>
          <li><Link href="/review/doda/" className={link}>dodaの評判</Link></li>
          <li><Link href="/review/beet-agent/" className={link}>BEET-AGENT（管理部門特化）の募集中求人の集計</Link></li>
          <li><Link href="/review/jac/" className={link}>JACリクルートメントの評判</Link></li>
          <li><Link href="/review/recruit-agent/" className={link}>リクルートエージェントの評判</Link></li>
          <li><Link href="/type/high-class/" className={link}>ハイクラス転職エージェントの比較</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています（許可番号の照合日は表の注記のとおり）。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
