import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/hitachi-dai2-shinsotsu/" },
  title: "日立製作所に第二新卒で入れる？新卒採用は「職歴の有無は問いません」・キャリア採用の第二新卒歓迎求人は7件【公式採用ページで確認】",
  description:
    "日立製作所に第二新卒で入れるかを、公式の新卒採用・キャリア採用ページ、募集職種一覧、有価証券報告書で確認しました。新卒採用は既卒者も「職歴の有無は問いません」と明記されています。キャリア採用で第二新卒歓迎と書かれた求人の必須条件と、採用人数の推移も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "日立製作所に第二新卒で入れる？新卒・キャリア採用の条件を公式採用ページで確認",
    description: "新卒採用は職歴の有無を問いません。キャリア採用の第二新卒歓迎求人の条件と採用人数を公式データで掲載しています。",
  },
};

const CHECKED = "2026年12月13日";
const link = "text-teal font-bold hover:underline";
const thc = "p-3 text-right";
const JOB = (n: string) => `https://hitachi.jposting.net/u/job.phtml?job_code=${n}`;

// キャリア採用 募集職種一覧（2026年12月13日時点 772件）のうち、職種名に「第二新卒」を含む7件（すべてデジタルサービスビジネスユニット(金融システム)・担当者クラス）
const JOBS = [
  { no: "2021", title: "日本の金融インフラを支える基幹システムのインフラエンジニア（担当）", req: "システムエンジニアとしてのシステム開発経験を2年以上お持ちの方", edu: "大卒以上" },
  { no: "2954", title: "政府系金融機関向け クラウド接続基盤構築 インフラエンジニア", req: "システムエンジニアとしてのシステム開発経験を2年以上お持ちの方", edu: "大卒以上" },
  { no: "2320", title: "政府系金融機関向け 次世代のリーダーを目指すインフラエンジニア", req: "インフラエンジニアとしてのシステム開発経験を2年以上お持ちの方", edu: "学歴不問" },
  { no: "262", title: "通信制御×ゼロトラストセキュリティ領域のシステムを担うエンジニア", req: "IT業界としての実務経験（目安2年以上）", edu: "学歴不問" },
  { no: "293", title: "顧客（損保）のDX領域拡大、基幹系システムの刷新を担うシステムアーキテクト（担当）", req: "システム開発経験（開発～リリース）を2年以上お持ちの方／金融業界におけるシステム開発経験（直近1年間以上）", edu: "大卒以上" },
  { no: "1913", title: "顧客（損保）のDX領域拡大、基幹系システムの刷新を担うシステムアーキテクト", req: "システム開発経験（開発～リリース）を2年以上お持ちの方／金融業界におけるシステム開発経験（直近1年間以上）", edu: "大卒以上" },
  { no: "1853", title: "金融業、産業・流通業ユーザ向け システム基盤開発のテクニカルエンジニア", req: "IT関連の職務経験のある方、もしくは、自己啓発を行い(基本情報技術者の資格を取得等)、IT関連の職種従事を目指している方", edu: "学歴不問" },
];

// 有価証券報告書（提出会社）
const YUHO = [
  { ki: "第155期（2024年3月期）", doc: "S100TP5S", n: "28,111人", age: "42.9歳", ten: "19.1年", pay: "9,359,857円" },
  { ki: "第156期（2025年3月期）", doc: "S100W56G", n: "25,892人", age: "42.6歳", ten: "18.7年", pay: "9,613,890円" },
  { ki: "第157期（2026年3月期）", doc: "S100YGBO", n: "25,934人", age: "42.2歳", ten: "18.1年", pay: "9,949,714円" },
];

const faqData = [
  {
    q: "日立製作所は第二新卒でも新卒採用に応募できますか？",
    a: "応募できます。新卒採用の募集対象は、卒業見込みの方に加えて「既に卒業された方で新規卒業予定者と同等の枠組みでの採用を希望される方（職歴の有無は問いません）」と書かれています（2026年12月13日確認）。卒業後の年数や年齢の上限は公式ページに記載がありません。",
  },
  {
    q: "日立製作所に第二新卒向けの採用枠はありますか？",
    a: "「第二新卒採用」「ポテンシャル採用」といった専用の採用区分は、新卒採用・キャリア採用のページには見当たりません。キャリア採用の募集職種一覧（772件）のうち、職種名に「第二新卒歓迎」「第二新卒可」などと書かれた求人が7件あり、いずれも金融システム分野の担当者クラスです（2026年12月13日時点）。",
  },
  {
    q: "第二新卒歓迎の求人に未経験で応募できますか？",
    a: "7件のうち6件は、必須条件にシステム開発などの経験2年以上（262番は「目安2年以上」）を挙げています。1853番だけは「IT関連の職務経験のある方、もしくは、自己啓発を行い(基本情報技術者の資格を取得等)、IT関連の職種従事を目指している方」とされ、経験年数の条件がありません。",
  },
  {
    q: "日立製作所の初任給はいくらですか？",
    a: "新卒採用ページの2026年4月実績は、修士課程卒312,000円、大学学部卒287,000円、高専卒247,000円です。大卒初任給は2024年の250,000円、2025年の269,000円から引き上げられています（各年の春季交渉の発表資料）。第二新卒歓迎の求人の月給は、7件中6件が287,000〜470,000円です。",
  },
  {
    q: "日立製作所はキャリア採用を何人採用していますか？",
    a: "2025年度の採用・入社人数は850名で、2026年度は1,100名を計画しています（2026年3月2日発表）。2015年度の150名から増え、同発表では「今年度初めて新卒採用を上回りました」と説明されています。正規雇用労働者の中途採用比率は2025年度52%です。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const sources = [
  { label: "日立製作所 新卒採用（募集要項・採用計画・初任給）", url: "https://www.hitachi.com/ja-jp/recruit/opportunities/newgraduate/" },
  { label: "日立製作所 キャリア採用（採用計画・中途採用比率）", url: "https://www.hitachi.com/ja-jp/recruit/opportunities/career/" },
  { label: "日立製作所 キャリア採用 募集職種一覧", url: "https://hitachi.jposting.net/" },
  { label: "日立製作所 ニュースリリース 2026年3月2日（2026年度の採用計画）", url: "https://www.hitachi.com/ja-jp/press/articles/2026/03/0302a/" },
  { label: "日立製作所 ニュースリリース 2025年2月27日（キャリア採用の拡大）", url: "https://www.hitachi.com/ja-jp/press/articles/2025/02/0227a/" },
  { label: "日立製作所 ニュースリリース 2026年3月18日（初任給の引き上げ）", url: "https://www.hitachi.com/ja-jp/press/articles/2026/03/0318b/" },
  { label: "日立製作所 ニュースリリース 2025年3月12日（初任給の引き上げ）", url: "https://www.hitachi.com/ja-jp/press/articles/2025/03/0312b/" },
  { label: "日立製作所 ニュースリリース 2024年3月13日（初任給の引き上げ）", url: "https://www.hitachi.co.jp/New/cnews/month/2024/03/0313a.pdf" },
  { label: "日立 ESGデータブック 2026（離職率）", url: "https://www.hitachi.com/content/dam/hitachi/global/ja_jp/sustainability/media/download/ja_esg_data2026.pdf" },
  { label: "日立製作所 第157期 有価証券報告書（EDINET・S100YGBO）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YGBO.pdf" },
  { label: "日立製作所 第156期 有価証券報告書（EDINET・S100W56G）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100W56G.pdf" },
  { label: "日立製作所 第155期 有価証券報告書（EDINET・S100TP5S）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100TP5S.pdf" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "日立製作所に第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            日立製作所に第二新卒で入れる？新卒採用は「職歴の有無は問いません」・キャリア採用の第二新卒歓迎求人は7件【公式採用ページで確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "応募可", l: "既卒者の新卒採用（職歴の有無は問わない）" },
              { v: "7件", l: "職種名に「第二新卒」を含むキャリア採用求人（772件中）" },
              { v: "1,100名", l: "キャリア採用計画（2026年度）" },
              { v: "52%", l: "正規雇用の中途採用比率（2025年度）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            日立製作所には、第二新卒が応募できる入口が2つあります。1つは<strong>新卒採用</strong>で、募集対象に「既に卒業された方で新規卒業予定者と同等の枠組みでの採用を希望される方（職歴の有無は問いません）」と明記されています。
            もう1つは<strong>キャリア採用</strong>で、募集職種一覧772件のうち7件が職種名で第二新卒を歓迎していますが、7件中6件は必須条件に経験2年以上（目安を含む）を挙げています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に、日立製作所の新卒採用・キャリア採用ページ、募集職種一覧、ニュースリリース、ESGデータブック、有価証券報告書で確認した内容です。選考の体験談や口コミは掲載していません。
          </p>
        </div>

        <h2>社会人経験の有無で選べる応募区分</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className="p-3 text-left">対象</th>
                <th className="p-3 text-left rounded-tr-lg">公式の記載</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3">新卒採用（大学・大学院・高専）</td>
                <td className="p-3">卒業見込みの方と、新卒と同じ枠組みでの採用を希望する既卒者（社会人経験の有無を問わない）</td>
                <td className="p-3">「既に卒業された方で新規卒業予定者と同等の枠組みでの採用を希望される方（職歴の有無は問いません）」。卒業後の年数・年齢の上限は記載なし</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">キャリア採用</td>
                <td className="p-3">求人ごとの応募資格を満たす方</td>
                <td className="p-3">「全社共通の採用条件になりますので、詳細は「募集職種一覧」に掲載されている内容をご確認ください」。第二新卒・ポテンシャル採用の専用区分は記載なし</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          新卒採用は、内定時点で職種や配属先を決める「ジョブマッチング型採用」です（第157期 有価証券報告書）。2027年度の新卒採用計画は850名（大学・大学院・高専卒）です。
          社会人経験がある方が新卒採用とキャリア採用のどちらに応募するかは、公式ページ上は本人の希望で選べる書き方になっています。新卒の枠組みで応募すると給与は初任給が基準になり、キャリア採用では求人ごとの給与・等級になります。
          第二新卒の転職先の企業規模（雇用動向調査）は<Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link>にまとめています。
        </p>

        <h2>キャリア採用で第二新卒を歓迎している7件の求人</h2>
        <p>
          募集職種一覧（{CHECKED}時点 772件）の階層別の内訳は、主任クラス481件、担当者クラス214件、課長クラス67件、部長クラス5件、本部長クラス1件、階層の記載なし4件です。
          職種名に「第二新卒」を含む7件は、すべてデジタルサービスビジネスユニット（金融システム）の担当者クラスでした。
        </p>
        <div className="overflow-x-auto mb-4 mt-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">求人番号・職種</th>
                <th className="p-3 text-left">必須条件（経験に関する部分）</th>
                <th className="p-3 text-left rounded-tr-lg">学歴</th>
              </tr>
            </thead>
            <tbody>
              {JOBS.map((j) => (
                <tr key={j.no} className="border-b border-gray-100">
                  <td className="p-3">
                    <a href={JOB(j.no)} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">【{j.no}】</a>
                    {j.title}
                  </td>
                  <td className="p-3">{j.req}</td>
                  <td className="p-3 whitespace-nowrap">{j.edu}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※日立製作所 キャリア採用 募集職種一覧（{CHECKED}確認）。職種名は一部省略しています。職種名に「第二新卒」を含まない求人の本文は確認していないため、ほかにも第二新卒を受け入れている求人がある可能性があります。
        </p>
        <p className="mb-10">
          月給は7件中6件が287,000〜470,000円、262番が422,000〜470,000円です。経験年数の条件がないのは1853番だけで、基本情報技術者の取得など自己啓発でIT職を目指している方も対象にしています。
          そのほかの6件は、システム開発やIT業界での実務経験2年以上（262番は目安）が必須条件です。社会人1〜2年目でIT以外の職種から応募する場合は、新卒採用の枠組みも選択肢になります。
          IT職の第二新卒の転職は<Link href="/type/it-engineer/" className={link}>ITエンジニア向けの転職エージェント</Link>も参考にしてください。
        </p>

        <h2>キャリア採用の人数と中途採用比率</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className={thc}>新卒採用（大学・大学院・高専）</th>
                <th className={thc}>キャリア採用</th>
                <th className="p-3 text-right rounded-tr-lg">正規雇用の中途採用比率</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">2023年度</td><td className={thc}>—</td><td className={thc}>600名</td><td className={thc}>45%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">2024年度</td><td className={thc}>—</td><td className={thc}>610名</td><td className={thc}>47%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">2025年度</td><td className={thc}>730名（2025年入社）</td><td className={thc}>850名</td><td className={thc}>52%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">2026年度</td><td className={thc}>770名（2026年入社）</td><td className={thc}>1,100名（計画）</td><td className={thc}>—</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※日立製作所 ニュースリリース（2025年2月27日・2026年3月2日）、キャリア採用ページの中途採用比率（公表日 2026年4月1日）。2023年度のキャリア採用は「2023 年度に新卒採用と同規模の 600 名に増加」との記載、2024・2025年度は各リリースの「採用・入社人数」です。新卒採用は各年4月入社の実績で、別に高校卒（2025年40名・2026年45名）がいます。{CHECKED}確認。
        </p>
        <p className="mb-10">
          キャリア採用は2015年度の150名から増え、2026年3月2日の発表では「今年度初めて新卒採用を上回りました」と説明されています。2026年度は約100名を本部長・部長・課長クラスで採用する計画で、残りの多くは主任・担当者クラスの採用です。
          日立製作所の自己都合による離職率は2025年度2.1%で、2021年度の1.8%から2%前後で推移しています（ESGデータブック 2026）。
        </p>

        <h2>初任給と社員データ（有価証券報告書）</h2>
        <p>
          新卒採用の初任給（2026年4月実績）は、修士課程卒312,000円、大学学部卒287,000円、高専卒247,000円です。大卒初任給は2024年250,000円、2025年269,000円、2026年287,000円と3年続けて18,000〜19,000円引き上げられています（各年の春季交渉の発表資料）。
          新卒採用ページには「より職責が大きいジョブに採用・配置することが妥当と評価された場合は、初任給以上の給与を個別に適用することがあります」とも書かれています。
        </p>
        <div className="overflow-x-auto mb-4 mt-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">期</th>
                <th className={thc}>従業員数</th>
                <th className={thc}>平均年齢</th>
                <th className={thc}>平均勤続年数</th>
                <th className="p-3 text-right rounded-tr-lg">平均年間給与</th>
              </tr>
            </thead>
            <tbody>
              {YUHO.map((x) => (
                <tr key={x.doc} className="border-b border-gray-100">
                  <td className="p-3">{x.ki}<span className="block text-xs text-text-muted">EDINET {x.doc}</span></td>
                  <td className={thc}>{x.n}</td>
                  <td className={thc}>{x.age}</td>
                  <td className={thc}>{x.ten}</td>
                  <td className={thc}>{x.pay}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※日立製作所 有価証券報告書（提出会社）。平均年間給与は「賞与及び基準外賃金を含んでいます」。第157期は前期比+3.5%です。{CHECKED}確認。
        </p>
        <p className="mb-10">
          平均年間給与は平均年齢42.2歳の正社員全体の値で、第二新卒で入社した直後の給与水準を示すものではありません。年収や中途採用の選考の詳細は<Link href="/company/hitachi/" className={link}>日立製作所への転職ガイド</Link>に、年収950万円前後の手取りは<Link href="/knowledge/tedori-950man/" className={link}>年収950万円の手取り</Link>にまとめています。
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
          <li><Link href="/company/hitachi/" className={link}>日立製作所への転職ガイド</Link></li>
          <li><Link href="/knowledge/fujitsu-dai2-shinsotsu/" className={link}>富士通に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/nttdata-dai2-shinsotsu/" className={link}>NTTデータに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/sony-dai2-shinsotsu/" className={link}>ソニーに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-itsumade/" className={link}>第二新卒はいつまでか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
          <li><Link href="/type/second-new-grad/" className={link}>第二新卒におすすめの転職エージェント</Link></li>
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
