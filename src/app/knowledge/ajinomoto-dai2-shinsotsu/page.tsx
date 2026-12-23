import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/ajinomoto-dai2-shinsotsu/" },
  title: "味の素に第二新卒で入れる？新卒採用は既卒者も「就労経験の有無は問いません」・キャリア採用17件の必須経験【公式採用ページで確認】",
  description:
    "味の素に第二新卒で入れるかを、新卒採用の募集要項、キャリア採用の公開求人17件、有価証券報告書で確認しました。職種別の応募資格と採用予定人数、キャリア採用比率、平均年収を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "味の素に第二新卒で入れる？新卒採用の応募資格とキャリア採用17件を確認",
    description: "新卒採用は既卒者も就労経験を問わず応募できます。キャリア採用の正社員求人は経験者向けです。",
  },
};

const CHECKED = "2026年12月15日";
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");

const ROLES = [
  { role: "R&D・エンジニアリング", num: "約40～60人" },
  { role: "生産", num: "約30～40人（大学・高専・高校の卒業者も対象）" },
  { role: "Sales", num: "約20～40人" },
  { role: "Business", num: "若干名" },
  { role: "財務・経理", num: "若干名" },
  { role: "法務", num: "若干名" },
  { role: "デジタル・情報システム", num: "若干名" },
];

// サステナビリティレポート2026 人事・労務データ（味の素（株））
const HIRES = [
  { y: "2023年度", fresh: 120, mid: 111, ratio: "48.1%" },
  { y: "2024年度", fresh: 140, mid: 134, ratio: "48.9%" },
  { y: "2025年度", fresh: 150, mid: 102, ratio: "40.5%" },
];

const YUHO = [
  { k: "第148期（2026年3月31日現在）", emp: 3705, age: 43.5, tenure: 18.9, salary: 10613479 },
  { k: "第147期（2025年3月31日現在）", emp: 3627, age: 44.3, tenure: 19.4, salary: 10367410 },
];

const faq = [
  {
    q: "味の素の新卒採用に第二新卒は応募できますか？",
    a: "応募できます。2027卒向けの新卒採用の募集要項では、各職種の応募資格に「大学をすでに卒業、または大学院をすでに修了されている方」が含まれ、「※就労経験の有無は問いませんが、採用に至った場合、2027年4月1日付で弊社への入社が可能な方」と書かれています。卒業後の年数の上限は記載がありません（2026年12月15日確認）。",
  },
  {
    q: "味の素の新卒採用の募集は今も受け付けていますか？",
    a: "2027卒向けの募集は終了しています。採用サイトのお知らせには「2026.06.18 27卒向け新卒採用の募集は終了いたしました。」と掲載されており、2026年12月15日時点で2028卒向けの募集要項はまだ公開されていません。2027卒の締切は、R&D・エンジニアリングが2026年1月21日（エントリーシート）、Sales・Business・財務・経理・法務が3月4日、生産が3月25日でした。",
  },
  {
    q: "味の素のキャリア採用に第二新卒向けの求人はありますか？",
    a: "2026年12月15日時点で採用管理システム（HRMOS）に掲載されていた17件のうち、「第二新卒」の記載があったのは障がい者採用の契約社員1件（「就労経験有無：第二新卒可能」）だけです。正社員の求人16件には第二新卒・ポテンシャル採用の記載はなく、本文で「3年以上」「5年以上（望ましい）」「3年程度」など経験年数に触れている求人が10件ありました。",
  },
  {
    q: "味の素は中途採用を多く行っていますか？",
    a: "サステナビリティレポート2026では、味の素（株）のキャリア採用比率は2023年度48.1%、2024年度48.9%、2025年度40.5%です。2025年度は新卒150人・キャリア102人でした。有価証券報告書では、キャリア採用で入社する従業員の比率を2026年度・2030年度とも50%以上にする目標を掲げています。",
  },
  {
    q: "味の素の平均年収はいくらですか？",
    a: `味の素の有価証券報告書（第148期・2026年3月31日現在）では、提出会社の平均年間給与は${n(YUHO[0].salary)}円（${n(YUHO[0].emp)}人・平均年齢${YUHO[0].age}歳・平均勤続年数${YUHO[0].tenure}年）で、前期の${n(YUHO[1].salary)}円から2.4%増えています。新卒の初任給は学士卒291,000円・修士卒303,000円・博士卒352,000円（2026年4月時点）です。`,
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "味の素 新卒採用 募集要項（R&D・エンジニアリング）", url: "https://www.ajinomoto.co.jp/company/jp/recruit/fresh/recruit/requirements-research.html" },
  { label: "味の素 新卒採用 募集要項（生産）", url: "https://www.ajinomoto.co.jp/company/jp/recruit/fresh/recruit/requirements-production.html" },
  { label: "味の素 新卒採用 募集要項（Sales/Business）", url: "https://www.ajinomoto.co.jp/company/jp/recruit/fresh/recruit/requirements-sales.html" },
  { label: "味の素 新卒採用 募集要項（財務・経理）", url: "https://www.ajinomoto.co.jp/company/jp/recruit/fresh/recruit/requirements-finance.html" },
  { label: "味の素 新卒採用 募集要項（法務）", url: "https://www.ajinomoto.co.jp/company/jp/recruit/fresh/recruit/requirements-legal.html" },
  { label: "味の素 新卒採用 募集要項（デジタル・情報システム）", url: "https://www.ajinomoto.co.jp/company/jp/recruit/fresh/recruit/requirements-digital.html" },
  { label: "味の素 新卒採用 よくあるご質問", url: "https://www.ajinomoto.co.jp/company/jp/recruit/fresh/recruit/faq.html" },
  { label: "味の素 キャリア採用 求人一覧（HRMOS）", url: "https://hrmos.co/pages/ajinomoto/jobs" },
  { label: "味の素 キャリア採用 選考フロー", url: "https://www.ajinomoto.co.jp/company/jp/recruit/career/recruit/flow/" },
  { label: "味の素グループ サステナビリティレポート2026（データブック）", url: "https://www.ajinomoto.co.jp/company/jp/ir/library/databook.html" },
  { label: "味の素 有価証券報告書 第148期（EDINET）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100Y992.pdf" },
  { label: "味の素 有価証券報告書 第147期（EDINET）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100VXJA.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "味の素に第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            味の素に第二新卒で入れる？新卒採用は既卒者も「就労経験の有無は問いません」・キャリア採用17件の必須経験【公式採用ページで確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "既卒可", l: "新卒採用（就労経験の有無は問わない）" },
              { v: "1件", l: "キャリア採用17件のうち「第二新卒」の記載（契約社員）" },
              { v: "40.5%", l: "キャリア採用比率（2025年度）" },
              { v: `${n(YUHO[0].salary)}円`, l: "平均年間給与（2026年3月期）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            味の素の新卒採用（2027卒向け）は、卒業予定の方に加えて<strong>「大学をすでに卒業、または大学院をすでに修了されている方」</strong>も対象で、<strong>「就労経験の有無は問いません」</strong>と明記しています。卒業後の年数の上限はなく、条件は2027年4月1日付で入社できることです。社会人経験のある第二新卒の方は、新卒採用の枠で応募できます。
            一方、キャリア採用の正社員求人16件はいずれも経験者向けで、第二新卒を対象とする記載はありませんでした。なお、2027卒の募集は終了しており、{CHECKED}時点で2028卒の募集要項は公開されていません。
          </p>
          <p className="text-xs text-text-muted mt-3">
            味の素の新卒・キャリア採用ページ、採用管理システム（HRMOS）、サステナビリティレポート2026、有価証券報告書は、いずれも{CHECKED}に確認しました。募集の内容は随時変わります。
          </p>
        </div>

        <h2>新卒採用の応募資格と採用予定人数（2027卒）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種</th>
                <th className="p-3 text-left rounded-tr-lg">採用予定人数</th>
              </tr>
            </thead>
            <tbody>
              {ROLES.map((x) => (
                <tr key={x.role} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{x.role}</td>
                  <td className="p-3">{x.num}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※味の素 新卒採用 募集要項（各ページに「こちらは2027卒向けの情報になります」と記載・{CHECKED}確認）。応募資格はいずれの職種も「2027年3月までに、大学を卒業予定または大学院を修了予定の方／大学をすでに卒業、または大学院をすでに修了されている方／※就労経験の有無は問いませんが、採用に至った場合、2027年4月1日付で弊社への入社が可能な方」です（生産は大学・高専・高校）。初任給は博士卒352,000円・修士卒303,000円・学士卒291,000円（2026年4月時点）。</p>
        <p className="mb-10">
          味の素は、新卒採用の対象を「卒業見込みかどうか」ではなく、2027年4月1日に入社できるかどうかで定めています。在職中の方でも、内定後に退職して4月1日に入社できれば応募資格を満たします。
          新卒採用のよくある質問には第二新卒・既卒に関する設問はなく、扱いは募集要項の応募資格の記載で判断することになります。
          新卒採用の選考は年1回で、2027卒はエントリーシートの締切が2026年1〜3月でした。次の募集（2028卒）の時期は、{CHECKED}時点で公式に記載がありません。
          新卒採用で既卒者の就業経験をどう扱うかは企業によって異なり、たとえば<Link href="/knowledge/mitsubishi-estate-dai2-shinsotsu/" className={link}>三菱地所</Link>は就業経験のある既卒者を対象外としています。
        </p>

        <h2>キャリア採用の公開求人17件（{CHECKED}時点）</h2>
        <p className="mb-4">
          採用管理システム（HRMOS）の味の素の求人一覧には17件（正社員16件・契約社員1件）が掲載されていました。勤務地は東海事業所（四日市市）・九州事業所（佐賀市）・川崎の研究所と工場・本社で、生産オペレーター、設備・エンジニアリング、研究開発、品質保証、CDMO事業の事業開発などの募集です。
        </p>
        <ul className="mb-4">
          <li>「第二新卒」の記載：障がい者採用の契約社員1件（味の素フィナンシャルソリューションズ出向・決算業務）。「就労経験有無：第二新卒可能　・　民間企業経験継続3年以上」</li>
          <li>正社員16件のうち、本文で「3年以上」「5年以上」「5年以上が望ましい」「3年程度」と経験年数に触れている求人：10件</li>
          <li>「ポテンシャル」の記載：0件</li>
          <li>想定年収（正社員16件）：500万〜1,300万円（最も低いのは生産オペレーターなどの500万〜800万円、最も高いのは品質保証の管理職の1,200万〜1,300万円）</li>
        </ul>
        <p className="text-xs text-text-muted mb-4">※味の素 キャリア採用 求人一覧（HRMOS）と各求人ページ（{CHECKED}確認）。想定年収は各求人ページに掲載された値です。各求人ページには「採用人数（2025年度実績）　キャリア採用：102人、キャリア採用率：40％※2030年度計画50%以上」と記載されています。</p>
        <p className="mb-10">
          キャリア採用の選考は、書類選考のあと職種に応じて2〜4回の面接で、応募から内定までは「通常1ヶ月～3ヶ月」とされています。
          社会人経験が1〜2年の方の場合、キャリア採用の正社員求人は経験年数や専門分野の実務経験を求めるものが中心のため、新卒採用の枠（就労経験を問わない）のほうが応募資格の点では入りやすい入口です。
        </p>

        <h2>新卒採用とキャリア採用の人数</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className="p-3 text-right">新卒</th>
                <th className="p-3 text-right">キャリア</th>
                <th className="p-3 text-right rounded-tr-lg">キャリア採用比率</th>
              </tr>
            </thead>
            <tbody>
              {HIRES.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right">{x.fresh}人</td>
                  <td className="p-3 text-right">{x.mid}人</td>
                  <td className="p-3 text-right">{x.ratio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※味の素グループ サステナビリティレポート2026 人事・労務データ「参考：味の素（株）」（{CHECKED}確認）。キャリアの人数には嘱託（2023年度3人・2024年度8人・2025年度3人）を含みます。2023年度・2024年度の値には集計見直しの注記があり、以前のレポートの人数とは一致しません。</p>
        <p className="mb-10">
          有価証券報告書（第148期）では、2025年度の「1年間で入社する従業員の内、キャリア採用で入社する従業員の比率」を40%、「全従業員の内、キャリア採用で入社した従業員の構成比」を20%としています。入社者の4割前後がキャリア採用ですが、従業員全体では新卒入社が8割を占めています。
        </p>

        <h2>平均年収（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">事業年度</th>
                <th className="p-3 text-right">従業員数</th>
                <th className="p-3 text-right">平均年齢</th>
                <th className="p-3 text-right">平均勤続年数</th>
                <th className="p-3 text-right rounded-tr-lg">平均年間給与</th>
              </tr>
            </thead>
            <tbody>
              {YUHO.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.emp)}人</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.age}歳</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.tenure}年</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.salary)}円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※味の素 有価証券報告書「提出会社の状況」。従業員数は就業従業員数で、臨時従業員（第148期218人・第147期227人）は外数です。平均年間給与は賞与および基準外賃金を含みます。</p>
        <p className="mb-10">
          味の素への中途採用全般は<Link href="/company/ajinomoto/" className={link}>味の素への転職ガイド</Link>、食品メーカーの年収比較は<Link href="/company/shokuhin-salary/" className={link}>食品・飲料業界の年収ランキング</Link>、第二新卒の転職全般は<Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link>にまとめています。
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
          <li><Link href="/company/ajinomoto/" className={link}>味の素への転職ガイド</Link></li>
          <li><Link href="/knowledge/ajinomoto-white/" className={link}>味の素の残業時間・有休・離職率</Link></li>
          <li><Link href="/company/shokuhin-salary/" className={link}>食品・飲料業界の年収ランキング</Link></li>
          <li><Link href="/knowledge/kddi-dai2-shinsotsu/" className={link}>KDDIに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/mitsubishi-estate-dai2-shinsotsu/" className={link}>三菱地所に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/shorai-sei-shigoto-ranking/" className={link}>将来性のある仕事ランキング</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-itsumade/" className={link}>第二新卒はいつまでか</Link></li>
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
