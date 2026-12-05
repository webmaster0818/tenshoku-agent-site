import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/fujitsu-dai2-shinsotsu/" },
  title: "富士通に第二新卒で入れる？新卒採用は既卒も「職歴の有無は問いません」・キャリア採用は応募制限なし【公式採用ページで確認】",
  description:
    "富士通に第二新卒で応募できるかを、公式の新卒・キャリア採用ページと有価証券報告書で確認しました。新卒採用は既卒も職歴の有無を問わず応募でき、キャリア採用も応募の制限を設けていません。求人の必須経験と平均年間給与1,012万円も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "富士通に第二新卒で入れる？採用区分を公式採用ページで確認",
    description: "新卒採用は既卒も職歴の有無を問わず応募可能。キャリア採用の求人ごとの必須経験も掲載しています。",
  },
};

const CHECKED = "2026年12月6日";
const link = "text-teal font-bold hover:underline";
const th = "p-3 text-right";

// 富士通 第126期 有価証券報告書（2026年3月31日現在）提出会社の状況
const YUHO = { employees: 32224, age: 42.7, tenure: 17.6, salary: 10122665 };
// 同 人事戦略に関する指標（提出会社）
const HIRES = [
  { y: "2023年度", hires: 2131, stay: 90 },
  { y: "2024年度", hires: 1686, stay: 90 },
  { y: "2025年度", hires: 1187, stay: 95 },
];
// キャリア採用 募集要項「正規雇用者におけるキャリア採用比率」（公表日 2022年6月21日）
const CAREER_RATIO = [
  { y: "2019年度", v: 29 },
  { y: "2020年度", v: 29 },
  { y: "2021年度", v: 35 },
];

// 富士通 求人検索（jobs.global.fujitsu.com）に掲載中の募集（2026年12月6日時点・抜粋）
const JOBS = [
  { id: "15598", job: "【第二新卒歓迎】大手顧客向け基幹システムの開発・保守（富士通Japan）", cls: "担当クラス", pay: "月給315,000円〜", req: "SEとしての経験があることが望ましいが、興味・関心があり、やる気がある方を歓迎" },
  { id: "14839", job: "官公庁向けSales", cls: "担当クラス", pay: "月給315,000円〜", req: "ビジネスマナー・コミュニケーションスキル、ICTに関する基本的知識（年数の指定なし）" },
  { id: "6779", job: "MONAKAサーバのPM（メンバークラス）", cls: "担当クラス", pay: "月給315,000円〜", req: "工程・課題管理の実務経験（プロジェクト全体の管理責任や意思決定経験は必須ではない）" },
  { id: "10362", job: "クラウド関連OSS製品の技術サポート", cls: "担当クラス", pay: "月給385,000円〜", req: "Linux製品のサポートまたはそれに準ずる業務経験（1年程度）" },
  { id: "6992", job: "次世代アクセラレータ向けソフトウェア開発", cls: "担当クラス", pay: "月給315,000円〜", req: "ソフトウェア開発経験（3年以上）" },
  { id: "8019", job: "SAPコンサルタント", cls: "リーダークラス", pay: "月給475,000円〜", req: "SAPコンサルタント資格、プロジェクト管理・リーダー経験（1年以上）など" },
];

const faq = [
  {
    q: "富士通に第二新卒の採用枠はありますか？",
    a: `${CHECKED}時点で、富士通の採用サイトに「第二新卒採用」という名前の常設の採用区分は見当たりませんでした。ただし、新卒採用の募集対象に「既卒の方で新規卒業予定者と同じ枠組みによる採用を希望される方（職歴の有無は問いません）」が含まれており、就業経験がある人も新卒採用に応募できます。求人検索では「第二新卒歓迎」と書かれた富士通Japanの募集が1件ありました。`,
  },
  {
    q: "社会人経験があっても富士通の新卒採用に応募できますか？",
    a: "応募できます。2027年卒の新卒募集要項の募集対象は、高専・大学・大学院を2027年3月までに卒業（修了）見込みの人、または「既卒の方で新規卒業予定者と同じ枠組みによる採用を希望される方（職歴の有無は問いません）」です。新卒採用FAQにも同じ趣旨の回答があり、卒業後の年数の上限は記載されていません。",
  },
  {
    q: "第二新卒は新卒採用とキャリア採用のどちらに応募すべきですか？",
    a: "キャリア採用のFAQでは、応募の制限（年齢・性別・キャリア等）は「特に制限を設けておりません」とされています。キャリア採用は求人ごとに必須経験が決まっているため、条件を満たす求人があればキャリア採用、条件に届かない場合は新卒採用の枠組みも選択肢になります。どちらの場合も、選考では担う職務と職責に応じて給与が決まります。",
  },
  {
    q: "富士通の新卒の給与はいくらですか？",
    a: "新卒募集要項では、給与は「担う職責に応じて決定」とされています。2026年4月時点（予定）で、入社後早期から自律的な業務遂行が求められる職務は月額315,000円、一定期間の育成が必要な職務は月額294,000円（いずれも諸手当を除く）で、高い専門性を持つ人にはさらに高い金額を個別に設定するとしています。",
  },
  {
    q: "富士通の平均年収はいくらですか？",
    a: `第126期 有価証券報告書（2026年3月31日現在）で、提出会社の平均年間給与は${YUHO.salary.toLocaleString("ja-JP")}円（平均年齢${YUHO.age}歳・平均勤続年数${YUHO.tenure}年・従業員数${YUHO.employees.toLocaleString("ja-JP")}人）です。前事業年度からの増減率は9.0%です。`,
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "富士通 新卒採用 募集要項（2027年卒・募集対象・給与）", url: "https://fujitsu.recruiting.jp.fujitsu.com/recruit/" },
  { label: "富士通 新卒採用 FAQ（既卒の応募）", url: "https://fujitsu.recruiting.jp.fujitsu.com/recruit/faq/" },
  { label: "富士通 キャリア採用 募集要項・FAQ（応募の制限・キャリア採用比率）", url: "https://fujitsu.recruiting.jp.fujitsu.com/career/application/" },
  { label: "富士通 求人検索（キャリア採用）", url: "https://www.jobs.global.fujitsu.com/search/?locale=ja_JP" },
  { label: "富士通 プレスリリース「ジョブ型人材マネジメント」に基づく採用方針について（2025年3月7日）", url: "https://info.archives.global.fujitsu/jp/news/2025/03/7.html" },
  { label: "富士通 プレスリリース 採用計画について（2024年3月19日）", url: "https://info.archives.global.fujitsu/jp/news/2024/03/19.html" },
  { label: "富士通 第126期 有価証券報告書（2026年6月26日提出）", url: "https://global.fujitsu/-/media/Project/Fujitsu/Fujitsu-HQ/ir/documents/secreport/126/126_Securities_Report.pdf?sc_lang=ja-JP" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "富士通に第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            富士通に第二新卒で入れる？新卒採用は既卒も「職歴の有無は問いません」・キャリア採用は応募制限なし【公式採用ページで確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "応募可", l: "職歴のある既卒者の新卒採用への応募" },
              { v: "制限なし", l: "キャリア採用の応募制限（年齢・キャリア等）" },
              { v: "31.5万円", l: "新卒の月額給与（自律的な職務・2026年4月予定）" },
              { v: `${Math.round(YUHO.salary / 10000).toLocaleString("ja-JP")}万円`, l: "提出会社の平均年間給与（有価証券報告書）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            富士通には「第二新卒」という名前の常設の採用区分は見当たりませんが、<strong>新卒採用は既卒者も「職歴の有無は問いません」として応募を受け付けており、キャリア採用も応募の制限を設けていません</strong>。
            第二新卒の人は、経験を満たすキャリア採用の求人に応募するか、新卒採用の枠組みで応募するかを選べます。
            富士通は2026年度入社者から新卒一括採用を廃止し、新卒・キャリアの区分にこだわらず職務ごとに通年で採用する方針を有価証券報告書に記載しています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            富士通の採用サイト・求人検索・プレスリリース・有価証券報告書は、いずれも{CHECKED}に確認しました。募集職種と応募条件は随時変わります。
          </p>
        </div>

        <h2>第二新卒が応募できる2つのルート</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">応募区分</th>
                <th className="p-3 text-left">対象（公式の記載）</th>
                <th className="p-3 text-left rounded-tr-lg">給与の決まり方</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold text-navy">新卒採用</td>
                <td className="p-3">2027年3月までに卒業（修了）見込みの人、または「既卒の方で新規卒業予定者と同じ枠組みによる採用を希望される方（職歴の有無は問いません）」</td>
                <td className="p-3 text-text-secondary">担う職責に応じて決定（月額294,000円または315,000円、高い職責は個別設定）</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold text-navy">キャリア採用</td>
                <td className="p-3">応募の制限（年齢・性別・キャリア等）は「特に制限を設けておりません」。求人ごとに必須の経験を記載</td>
                <td className="p-3 text-text-secondary">経験・能力を考慮し、当社規定により決定（求人ごとに月給の下限を記載）</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※富士通 新卒採用 募集要項（2027年卒）・新卒採用FAQ・キャリア採用 募集要項/FAQ（{CHECKED}確認）。新卒の給与は2026年4月時点（予定）で諸手当を除く金額です。
        </p>
        <p className="mb-10">
          2025年3月7日のプレスリリースでは、新卒入社者にもジョブ型人材マネジメントを広げ、「大半の新卒入社者は年収約550万円から700万円程度となる見込み」と説明しています。
          新卒採用の枠組みで応募する場合も、職歴の有無ではなく、担う職務と職責で処遇が決まる仕組みです。
          キャリア採用の選考は書類選考・1次面接・WEB適性検査・2次面接で、期間は2週間〜1か月程度とされています。
        </p>

        <h2>キャリア採用の求人と必須経験（掲載中の募集から6件）</h2>
        <p className="mb-4">
          {CHECKED}時点の求人検索の掲載件数は335件で、富士通のほか採用出向会社・グループ会社の募集を含みます。「第二新卒」で検索すると、富士通Japanの募集1件が表示されました。経験年数の条件が短い募集を中心に抜粋します。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種</th>
                <th className="p-3 text-left">ポジション</th>
                <th className="p-3 text-right">給与（下限）</th>
                <th className="p-3 text-left rounded-tr-lg">必須経験の記載（要約）</th>
              </tr>
            </thead>
            <tbody>
              {JOBS.map((x) => (
                <tr key={x.id} className="border-b border-gray-100">
                  <td className="p-3">{x.job}</td>
                  <td className="p-3 whitespace-nowrap">{x.cls}</td>
                  <td className={`${th} whitespace-nowrap`}>{x.pay}</td>
                  <td className="p-3">{x.req}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※富士通 求人検索の各募集要項（求人ID {JOBS.map((x) => x.id).join("・")}、{CHECKED}確認）。富士通Japanの募集以外は富士通株式会社の募集です。募集は随時変わります。
        </p>
        <p className="mb-10">
          担当クラスの募集は月給315,000円〜（年収6,300,000円〜）が多く、新卒採用の自律的な職務の月額と同じ水準です。
          年数を明記しない募集や「1年程度」の募集もある一方、開発・コンサルティング系では3年以上やリーダー経験を求める募集が中心です。
          社会人1〜2年目の場合は、年数の条件がない営業・PMメンバーなどの募集か、新卒採用の枠組みが現実的な選択肢になります。
        </p>

        <h2>採用人数と定着率</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className={th}>新規採用数（提出会社）</th>
                <th className="p-3 text-right rounded-tr-lg">新卒入社3年後定着率</th>
              </tr>
            </thead>
            <tbody>
              {HIRES.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.hires.toLocaleString("ja-JP")}名</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.stay}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※富士通 第126期 有価証券報告書「人事戦略に関する指標」（{CHECKED}確認）。新規採用数は新卒・キャリアの内訳が公表されていません。
        </p>
        <p className="mb-10">
          キャリア採用の比率として公表されている最新の数値は、正規雇用者のキャリア採用比率{CAREER_RATIO.map((x) => `${x.y} ${x.v}%`).join("・")}（公表日 2022年6月21日）です。
          2024年3月19日のプレスリリースでは、2024年度のキャリア採用を計画数を定めずに2,000名以上、2025年度の新卒採用を800名程度とする計画が示されていました（富士通Japanを含む）。
          従業員数は1年間で2,626人減って{YUHO.employees.toLocaleString("ja-JP")}人となっており、採用数も2023年度から減少しています。
        </p>

        <h2>第二新卒で富士通を目指すときの進め方</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "求人検索で年数条件のない募集を探す", d: "キャリア採用の求人は職種ごとに必須経験が異なります。「1年程度」や年数の指定がない募集もあるため、今の仕事の経験（営業・SE・サポートなど）に近い募集を求人検索で確認します。" },
            { t: "条件に届かなければ新卒採用の枠組みも検討する", d: "新卒採用は職歴の有無を問わず既卒者も応募できます。応募する職種（コース）と、担う職責によって月額294,000円と315,000円のどちらになるかが選考の過程で決まる点を確認しておきます。" },
            { t: "グループ会社や他のSIerも比べる", d: "富士通Japanなどの採用出向会社・グループ会社の募集も同じ求人検索に掲載されています。若手向けの求人を扱う転職エージェントに、経験年数で応募できる求人を確認してもらう方法もあります。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          富士通の平均年収や中途採用の全体像は<Link href="/company/fujitsu/" className={link}>富士通への転職</Link>、第二新卒の転職全般は<Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link>にまとめています。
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
          <li><Link href="/company/fujitsu/" className={link}>富士通への転職（平均年収・中途採用）</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-itsumade/" className={link}>第二新卒はいつまでか</Link></li>
          <li><Link href="/knowledge/sony-dai2-shinsotsu/" className={link}>ソニーに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/nttdata-dai2-shinsotsu/" className={link}>NTTデータに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/hakuhodo-dai2-shinsotsu/" className={link}>博報堂に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/ninkatsu-tenshoku/" className={link}>妊活中の転職で確認すること</Link></li>
          <li><Link href="/type/second-new-grad/" className={link}>第二新卒向けの転職エージェント</Link></li>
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
