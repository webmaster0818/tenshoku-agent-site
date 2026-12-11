import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/mitsui-fudosan-dai2-shinsotsu/" },
  title: "三井不動産に第二新卒で入れる？新卒採用は「職歴がない方」が条件・キャリア採用は就業経験4年以上が目安【公式採用ページで確認】",
  description:
    "三井不動産に第二新卒で入れるかを、公式の新卒採用・キャリア採用ページと人事データ、有価証券報告書で確認しました。新卒採用は職歴がない方が対象で、公式FAQに「第2新卒の募集もしておりません」とあります。キャリア採用の目安（就業経験満4年以上）と採用人数の推移も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "三井不動産に第二新卒で入れる？新卒・キャリア採用の条件を公式採用ページで確認",
    description: "新卒採用は職歴がない方が対象です。キャリア採用の目安と採用人数の推移を公式データで掲載しています。",
  },
};

const CHECKED = "2026年12月12日";
const link = "text-teal font-bold hover:underline";
const thc = "p-3 text-right";

// 三井不動産 人事データ（www.hrm.mitsuifudosan.co.jp/data/）。新卒採用は4月1日時点
const HIRE = [
  { y: "2023年度", fresh: 60, career: 49, ratio: "45.0%" },
  { y: "2024年度", fresh: 63, career: 56, ratio: "47.1%" },
  { y: "2025年度", fresh: 72, career: 43, ratio: "37.4%" },
];
// キャリア採用FAQ「過去6年間の採用実績（総合職）」
const CAREER_SOUGOU = [
  { y: "2020年度", v: 30 },
  { y: "2021年度", v: 26 },
  { y: "2022年度", v: 31 },
  { y: "2023年度", v: 24 },
  { y: "2024年度", v: 27 },
  { y: "2025年度", v: 22 },
];

const faqData = [
  {
    q: "三井不動産は第二新卒を募集していますか？",
    a: "新卒採用の枠では募集していません。新卒採用のよくある質問に「インターンシップやアルバイトの経験は「職歴」に含みませんが、社員として雇用された経験は「職歴」となります。（第2新卒の募集もしておりません）」と書かれています。社会人経験のある方の窓口は総合職キャリア採用で、応募資格の目安は大学卒業後の就業経験満4年以上です（2026年12月12日確認）。",
  },
  {
    q: "就業経験が4年未満でもキャリア採用に応募できますか？",
    a: "応募はできます。総合職キャリア採用の募集要項には「大学卒業後または大学院修了後の就業経験満4年以上の方」とあり、続けて「あくまでも目安であり、ご応募の絶対条件ではありません」と書かれています。キャリア採用のよくある質問にも「就業経験年数は応募の絶対条件ではありません」とあります。ただし、目安より短い経験で採用された人数は公表されていません。",
  },
  {
    q: "既卒（就職していない）なら新卒採用に応募できますか？",
    a: "2028年4月入社の新卒採用の応募資格は「2028年3月までに四年制大学・大学院を卒業・修了または卒業・修了見込みの方」と「職歴がない方」の両方を満たすことで、「年齢制限はございません」と書かれています。卒業後の年数の条件は書かれていないため、社員として雇用された経験がなければ既卒でも応募資格を満たす書き方です。",
  },
  {
    q: "三井不動産の初任給はいくらですか？",
    a: "新卒採用の募集要項では、総合職が大卒340,000円・院卒400,000円、業務職が大卒270,000円です（2027年4月入社予定の金額）。キャリア採用の給与は「当社規定による」とされ、金額は公表されていません。",
  },
  {
    q: "三井不動産のキャリア採用は毎年何人ですか？",
    a: "キャリア採用のよくある質問に掲載された総合職の採用実績は、2020年度30名、2021年度26名、2022年度31名、2023年度24名、2024年度27名、2025年度22名です。人事データのキャリア採用（職掌の区別なし）は2025年度43名で、正社員の中途採用比率は37.4%です。",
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
  { label: "三井不動産 新卒採用 募集要項（2028年4月入社）", url: "https://recruit.mitsuifudosan.co.jp/shinsotsu/recruit/requirements/" },
  { label: "三井不動産 新卒採用 よくある質問（職歴・第2新卒の扱い）", url: "https://recruit.mitsuifudosan.co.jp/shinsotsu/recruit/faq/" },
  { label: "三井不動産 新卒採用 選考スケジュール（総合職）", url: "https://recruit.mitsuifudosan.co.jp/shinsotsu/recruit/schedule/sougou/" },
  { label: "三井不動産 総合職キャリア採用 募集要項", url: "https://recruit.mitsuifudosan.co.jp/career/recruit/requirements.html" },
  { label: "三井不動産 総合職キャリア採用 よくある質問（採用実績）", url: "https://recruit.mitsuifudosan.co.jp/career/recruit/faq.html" },
  { label: "三井不動産 人事データ（採用人数・中途採用比率・離職率）", url: "https://www.hrm.mitsuifudosan.co.jp/data/" },
  { label: "三井不動産 ESGデータ（社会）", url: "https://www.mitsuifudosan.co.jp/esg_csr/esg_data/society/" },
  { label: "厚生労働省 女性の活躍推進企業データベース 三井不動産株式会社", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/detail?id=1039" },
  { label: "三井不動産 第114期 有価証券報告書（EDINET・S100YHUO）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YHUO.pdf" },
  { label: "三井不動産 第113期 有価証券報告書（EDINET・S100VWQS）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100VWQS.pdf" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "三井不動産に第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            三井不動産に第二新卒で入れる？新卒採用は「職歴がない方」が条件・キャリア採用は就業経験4年以上が目安【公式採用ページで確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "募集なし", l: "新卒採用での第2新卒（新卒採用FAQ）" },
              { v: "満4年以上", l: "総合職キャリア採用の就業経験の目安（絶対条件ではない）" },
              { v: "22名", l: "総合職キャリア採用の実績（2025年度）" },
              { v: "37.4%", l: "正社員の中途採用比率（2025年度）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            三井不動産は、<strong>新卒採用の枠では第二新卒を募集していません</strong>。新卒採用の応募資格は「職歴がない方」で、よくある質問にも「第2新卒の募集もしておりません」と書かれています。
            社会人経験のある方の窓口は<strong>総合職キャリア採用</strong>で、応募資格は「大学卒業後または大学院修了後の就業経験満4年以上の方」ですが、公式に「あくまでも目安であり、ご応募の絶対条件ではありません」と明記されています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に、三井不動産の新卒採用・キャリア採用ページ、人事データ、有価証券報告書で確認した内容です。選考の体験談や口コミは掲載していません。
          </p>
        </div>

        <h2>社会人経験の有無で決まる応募区分</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">あなたの状況</th>
                <th className="p-3 text-left">応募できる区分</th>
                <th className="p-3 text-left rounded-tr-lg">公式の記載</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3">大学卒業後、社員として働いた経験がない（既卒）</td>
                <td className="p-3">新卒採用（総合職・業務職）</td>
                <td className="p-3">「2028年3月までに四年制大学・大学院…を卒業・修了または卒業・修了見込み」「職歴がない方」の両方を満たす方。「年齢制限はございません」</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">社員として働いた経験がある（4年未満）</td>
                <td className="p-3">総合職キャリア採用（目安に届かない応募）</td>
                <td className="p-3">新卒採用FAQ「社員として雇用された経験は「職歴」となります。（第2新卒の募集もしておりません）」／キャリア採用「あくまでも目安であり、ご応募の絶対条件ではありません」</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">社員として働いた経験が満4年以上</td>
                <td className="p-3">総合職キャリア採用</td>
                <td className="p-3">「大学卒業後または大学院修了後の就業経験満4年以上の方」「不動産業務に関する経験は不問です」</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          インターンシップやアルバイトの経験は「職歴」に含まれません（新卒採用FAQ）。そのため、卒業後に正社員として就職した方は、在籍期間が短くても新卒採用には応募できず、キャリア採用に応募することになります。
          キャリア採用の就業経験4年は目安ですが、目安に届かない経験年数で入社した人の数は公表されていません。卒業後3年以内の方が応募する場合は、これまでの業務で示せる成果を具体的に準備しておくことが大切です。
          第二新卒の転職先の企業規模（雇用動向調査）は<Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link>にまとめています。
        </p>

        <h2>キャリア採用の人数と中途採用比率</h2>
        <p>
          キャリア採用のよくある質問には「採用人数は固定していません」とあり、過去6年間の総合職の採用実績が掲載されています。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                {CAREER_SOUGOU.map((x, i) => (
                  <th key={x.y} className={`p-3 text-right ${i === 0 ? "rounded-tl-lg" : ""} ${i === CAREER_SOUGOU.length - 1 ? "rounded-tr-lg" : ""}`}>{x.y}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                {CAREER_SOUGOU.map((x) => (
                  <td key={x.y} className={thc}>{x.v}名</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※三井不動産 総合職キャリア採用 よくある質問「過去6年間の採用実績（総合職）」（{CHECKED}確認）。</p>
        <p>人事データでは、新卒採用とキャリア採用（職掌の区別なし）の人数、正社員の中途採用比率が公表されています。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className={thc}>新卒採用</th>
                <th className={thc}>キャリア採用</th>
                <th className="p-3 text-right rounded-tr-lg">正社員の中途採用比率</th>
              </tr>
            </thead>
            <tbody>
              {HIRE.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className={thc}>{x.fresh}名</td>
                  <td className={thc}>{x.career}名</td>
                  <td className={thc}>{x.ratio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※三井不動産 人事データ（{CHECKED}確認）。新卒採用は4月1日時点。2026年度の新卒採用は66名で、同年度のキャリア採用人数と中途採用比率は掲載されていません。</p>
        <p className="mb-10">
          2025年度のキャリア採用は、人事データでは43名、キャリア採用FAQの総合職では22名です。人事データの値は職掌を区別していない人数で、エキスパート職などを含む可能性がありますが、内訳は公表されていません。
          正社員の自己都合退職率（当社単体）は2025年度1.28%で、2019年度の0.53%から上がっています（ESGデータ）。
        </p>

        <h2>新卒採用の初任給・選考スケジュール</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr className="border-b border-gray-100"><th className="bg-gray-50 text-left px-3 py-2 w-40">職種</th><td className="px-3 py-2">総合職（本社ほか国内各地・海外・地域限定不可）／業務職（本社ほか首都圏・地域限定）。併願はできません</td></tr>
              <tr className="border-b border-gray-100"><th className="bg-gray-50 text-left px-3 py-2">初任給</th><td className="px-3 py-2">総合職 大卒340,000円・院卒400,000円／業務職 大卒270,000円（2027年4月入社予定の金額）</td></tr>
              <tr className="border-b border-gray-100"><th className="bg-gray-50 text-left px-3 py-2">総合職の日程（2028年4月入社）</th><td className="px-3 py-2">エントリー受付開始 2026年12月21日／エントリーシート提出 2027年1月20日まで／AI面接・適性検査 2027年1月25日まで。一次・二次・最終面談は東京で対面の予定</td></tr>
              <tr className="border-b border-gray-100"><th className="bg-gray-50 text-left px-3 py-2">採用予定人数</th><td className="px-3 py-2">公式に記載なし（2026年度の新卒採用実績は66名）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">※三井不動産 新卒採用 募集要項・選考スケジュール（総合職）・人事データ（{CHECKED}確認）。総合職の選考スケジュールには「上記日程以降、2028 年4月入社新卒採用選考（総合職）は実施いたしません」と書かれています。</p>

        <h2>総合職キャリア採用の条件と社員データ</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr className="border-b border-gray-100"><th className="bg-gray-50 text-left px-3 py-2 w-40">応募資格</th><td className="px-3 py-2">大学卒業後または大学院修了後の就業経験満4年以上（目安・絶対条件ではない）。不動産業務の経験は不問</td></tr>
              <tr className="border-b border-gray-100"><th className="bg-gray-50 text-left px-3 py-2">給与</th><td className="px-3 py-2">当社規定による</td></tr>
              <tr className="border-b border-gray-100"><th className="bg-gray-50 text-left px-3 py-2">勤務</th><td className="px-3 py-2">スーパーフレックス制度（コアタイム無し）・年間休日122日（2024年度）・本社ほか国内各地・海外（地域限定不可）</td></tr>
              <tr className="border-b border-gray-100"><th className="bg-gray-50 text-left px-3 py-2">筆記試験</th><td className="px-3 py-2">「不動産の専門知識に関する出題はありません」（キャリア採用FAQ）</td></tr>
              <tr className="border-b border-gray-100"><th className="bg-gray-50 text-left px-3 py-2">提出会社の従業員</th><td className="px-3 py-2">1,981人・平均42.1歳・平均勤続16.0年・平均年間給与18,555千円（第114期・2026年3月31日現在）</td></tr>
              <tr className="border-b border-gray-100"><th className="bg-gray-50 text-left px-3 py-2">総合職の平均残業</th><td className="px-3 py-2">19.7時間（女性の活躍推進企業データベース）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※三井不動産 総合職キャリア採用 募集要項・よくある質問、第114期有価証券報告書（2026年6月24日提出・EDINET S100YHUO）、女性の活躍推進企業データベース（データ最終更新 2026年12月7日）。{CHECKED}確認。
          平均年間給与は前期（第113期）の17,562千円から5.7%増えています。有報の注記どおり、賞与と基準外賃金を含む正社員の平均で、職掌・年齢による差があります。
        </p>
        <p className="mb-10">
          2026年度の総合職キャリア採用について、コーポレートサイトの採用情報には「情報を公開しました」と掲載されています。募集期間は年度ごとに変わるため、応募前にキャリア採用ページで受付中かどうかをご確認ください。
          年収や選考の詳細は<Link href="/company/mitsui-fudosan/" className={link}>三井不動産への転職ガイド</Link>にまとめています。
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
          <li><Link href="/company/mitsui-fudosan/" className={link}>三井不動産への転職ガイド</Link></li>
          <li><Link href="/company/fudosan-salary/" className={link}>不動産会社の年収ランキング</Link></li>
          <li><Link href="/knowledge/fudosan-fund-tenshoku/" className={link}>不動産ファンドへの転職</Link></li>
          <li><Link href="/knowledge/rakuten-dai2-shinsotsu/" className={link}>楽天に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-itsumade/" className={link}>第二新卒はいつまでか</Link></li>
          <li><Link href="/knowledge/rakus-nenshu/" className={link}>ラクスの年収</Link></li>
          <li><Link href="/review/ecareer/" className={link}>イーキャリアの評判</Link></li>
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
