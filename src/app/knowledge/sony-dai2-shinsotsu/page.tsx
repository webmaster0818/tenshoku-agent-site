import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/sony-dai2-shinsotsu/" },
  title: "ソニーに第二新卒で入れる？新卒採用は卒業後3年未満なら職歴があっても応募可・経験者採用も「第二新卒応募可」【公式採用ページで確認】",
  description:
    "ソニーに第二新卒で応募できるかを、ソニー株式会社・ソニーセミコンダクタソリューションズ・SIEの公式採用ページと有価証券報告書で確認しました。3社とも新卒採用は卒業後3年未満なら職歴があっても応募でき、経験者採用は「第二新卒応募可」です。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ソニーに第二新卒で入れる？3社の応募資格を公式採用ページで確認",
    description: "新卒採用は最終学歴卒業後3年未満なら職歴があっても応募可能。経験者採用の必須経験も掲載しています。",
  },
};

const CHECKED = "2026年12月6日";
const link = "text-teal font-bold hover:underline";

// 各社の新卒採用 募集要項（2026年12月6日確認）
const COMPANIES = [
  { name: "ソニー株式会社", year: "2027年4月時点", req: "最終学歴卒業後3年未満の方（職歴をお持ちの場合を含みます）", pay: "大学卒 初任給333,000円〜（月給・2026年度）" },
  { name: "ソニーセミコンダクタソリューションズ", year: "2028年4月時点", req: "最終学歴卒業後3年未満の方（職歴をお持ちの場合を含みます）", pay: "大学卒 333,000円（2026年度実績）" },
  { name: "ソニー・インタラクティブエンタテインメント（SIE）", year: "2027年4月時点", req: "最終学歴卒業後3年未満の方（職歴をお持ちの場合を含みます）", pay: "学部卒 年俸510万円（月42.5万円・固定残業手当 月45時間相当を含む・2026年度予定）" },
];

// SIE の求人（Greenhouse に掲載・2026年12月6日時点）の必須経験から抜粋
const JOBS = [
  { job: "ソニー株式会社 ポジションサーチ（SECOP0001）", req: "社会人経験2年以上、職務内容に記載の職種での経験" },
  { job: "SIE 開発サポートエンジニア（グラフィックス担当）", req: "C++プログラミングの実務経験2年以上" },
  { job: "SIE サーバーサイドエンジニア（PlayStationオンラインサービス開発）", req: "サーバーサイド/バックエンドの開発経験 3年以上" },
  { job: "SIE Sr. Program Manager / Sr. Project Manager", req: "プログラム／プロジェクトマネジメント業務の実務経験 5年以上" },
];

// ソニーグループ 有価証券報告書（2025年度・2026年3月31日現在）
const YUHO = { employees: 2166, age: 42.7, tenure: 16.0, salary: 11550986 };

const faq = [
  {
    q: "ソニーに第二新卒で応募できますか？",
    a: `応募できます。ソニー株式会社の経験者採用の募集要項には「第二新卒応募可」と記載されています。また、ソニー株式会社・ソニーセミコンダクタソリューションズ・SIEの新卒採用は、いずれも「最終学歴卒業後3年未満の方（職歴をお持ちの場合を含みます）」を応募資格に含めています（${CHECKED}確認）。`,
  },
  {
    q: "社会人経験があってもソニーの新卒採用に応募できますか？",
    a: "最終学歴の卒業後3年未満であれば応募できます。ソニー株式会社の2027年度の新卒採用では「2027年4月時点で、最終学歴卒業後3年未満の方（職歴をお持ちの場合を含みます）」が応募資格です。卒業後3年以上たっている場合は、経験者採用への応募になります。",
  },
  {
    q: "新卒採用と経験者採用に同時に応募できますか？",
    a: "ソニーセミコンダクタソリューションズの新卒採用FAQでは、卒業後3年以内であれば新卒採用に応募でき、経験者採用にも応募できるものの「いずれか一方でのご応募受付」としています。ソニー株式会社の経験者採用では、同じ会社で一度に複数職種へ応募することは控えるよう求めており、異なる会社への併願は可能です。",
  },
  {
    q: "ソニーの第二新卒の給与はいくらですか？",
    a: "ソニー株式会社の経験者採用の募集要項では、新卒と同じ初任給の表（大学卒333,000円〜・修士了363,000円〜・博士了383,000円〜）に「経験や能力を考慮の上、当社規定により決定」と付記されています。ポジションサーチの求人の年収は6,500,000〜15,000,000円と記載されています。",
  },
  {
    q: "ソニーの平均年収はいくらですか？",
    a: `ソニーグループの有価証券報告書（2026年3月31日現在）で、提出会社（ソニーグループ㈱・${YUHO.employees.toLocaleString("ja-JP")}人）の平均年間給与は${YUHO.salary.toLocaleString("ja-JP")}円（平均年齢${YUHO.age}歳・平均勤続年数${YUHO.tenure.toFixed(1)}年）です。持株会社の数値で、ソニー株式会社単体の平均給与は有価証券報告書に記載されていません。`,
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "ソニー株式会社 新卒採用 募集要項", url: "https://www.sony.co.jp/recruit/newgrads/" },
  { label: "ソニー株式会社 経験者採用 募集要項（第二新卒応募可）", url: "https://www.sony.co.jp/recruit/mid-career/" },
  { label: "ソニー株式会社 SECOP0001 ポジションサーチ（Zookeep）", url: "https://app.zookeep.com/career/sonycorp/secop0001-8787" },
  { label: "ソニーセミコンダクタソリューションズ 新卒採用（募集要項・FAQ）", url: "https://recruit.sony-semicon.com/new-graduate/" },
  { label: "ソニー・インタラクティブエンタテインメント 新卒採用（東京）", url: "https://careers.playstation.com/ja/locations/tokyo/new-grads/careers" },
  { label: "ソニー・インタラクティブエンタテインメント 求人一覧（Greenhouse）", url: "https://job-boards.greenhouse.io/siei" },
  { label: "EDINET ソニーグループ 有価証券報告書 2025年度（2026年6月18日提出・S100YE2C）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YE2C.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "ソニーに第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ソニーに第二新卒で入れる？新卒採用は卒業後3年未満なら職歴があっても応募可・経験者採用も「第二新卒応募可」【公式採用ページで確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "3年未満", l: "職歴があっても新卒採用に応募できる卒業後の期間" },
              { v: "応募可", l: "ソニー株式会社 経験者採用の第二新卒" },
              { v: "33.3万円", l: "ソニー株式会社の大学卒初任給（2026年度・月給）" },
              { v: "31.3%", l: "国内の入社者に占める他社・他職種経験者（2025年度）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            ソニーには第二新卒が応募できるルートが2つあります。<strong>最終学歴の卒業後3年未満なら職歴があっても新卒採用に応募でき、ソニー株式会社の経験者採用も「第二新卒応募可」</strong>と明記しています。
            新卒採用の条件は、ソニー株式会社・ソニーセミコンダクタソリューションズ・SIEの3社で同じ表現です。
            一方で、経験者採用の求人は「社会人経験2年以上」や職種の実務経験2〜5年以上を必須とするものが多く、社会人1年目前後の場合は新卒採用の枠のほうが応募しやすい状況です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            各社の採用ページ・求人とソニーグループの有価証券報告書は、いずれも{CHECKED}に確認しました。ソニーグループポータル（sony.com）の採用ページは当サイトから閲覧できなかったため、各社の採用ページの記載で確認しています。
          </p>
        </div>

        <h2>新卒採用の応募資格（3社の比較）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">会社</th>
                <th className="p-3 text-left">既卒・職歴ありの応募資格</th>
                <th className="p-3 text-left rounded-tr-lg">初任給</th>
              </tr>
            </thead>
            <tbody>
              {COMPANIES.map((x) => (
                <tr key={x.name} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{x.name}</td>
                  <td className="p-3">{x.year}で「{x.req}」</td>
                  <td className="p-3 text-text-secondary">{x.pay}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※各社の新卒採用 募集要項（{CHECKED}確認）。募集人数はいずれの募集要項にも記載がありません。
        </p>
        <p className="mb-10">
          3社とも、卒業見込みの学生に加えて「最終学歴卒業後3年未満の方（職歴をお持ちの場合を含みます）」を応募資格としています。たとえば2024年3月に大学を卒業して働いている人は、2027年4月時点で卒業後3年1か月となるため、ソニー株式会社の2027年度の新卒採用の対象外です。
          ソニーセミコンダクタソリューションズは募集の年度が1年先（2028年4月時点）で、新卒採用FAQでは新卒採用と経験者採用は「いずれか一方でのご応募受付」としています。
          ソニー株式会社の新卒採用は年間休日126日（2026年度）、フレックスタイム制（コアタイムなし）と記載されています。
        </p>

        <h2>経験者採用の応募資格と必須経験</h2>
        <p className="mb-4">
          ソニー株式会社の経験者採用の募集要項は、応募資格を「求人領域の専門性をお持ちの方を募集しております。」としたうえで「第二新卒応募可」と記載しています。給与は新卒の初任給の表に「経験や能力を考慮の上、当社規定により決定」と付記されています。
          求人の必須経験は次のとおりです。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">求人</th>
                <th className="p-3 text-left rounded-tr-lg">必須経験の記載（要約）</th>
              </tr>
            </thead>
            <tbody>
              {JOBS.map((x) => (
                <tr key={x.job} className="border-b border-gray-100">
                  <td className="p-3">{x.job}</td>
                  <td className="p-3">{x.req}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※ソニー株式会社のポジションサーチ（Zookeep）、SIEの求人（Greenhouse）の各募集要項（{CHECKED}確認）。SIEの求人は{CHECKED}時点で47件（すべて東京）でした。募集は随時変わります。
        </p>
        <p className="mb-10">
          ソニー株式会社の求人ページに掲載されていたのは、経歴に合うポジションを探す「ポジションサーチ」の1件で、必須条件は「社会人経験2年以上」、年収は6,500,000〜15,000,000円です。
          SIEの求人では、必須の実務経験を2年以上とする募集から、5年以上とするマネジメント職の募集まであります。
          「第二新卒応募可」とあっても、求人ごとの必須経験を満たす必要がある点に注意が必要です。
        </p>

        <h2>他社・他職種経験者の採用比率</h2>
        <p className="mb-10">
          ソニーグループの有価証券報告書（2025年度）では、ソニーグループ㈱と国内の連結子会社の入社者全体に占める他社・他職種経験者の採用比率は、2024年度28.9%、2025年度31.3%です（2025年度は金融事業のパーシャル・スピンオフに伴い継続事業のみ、2024年度も同じ基準で組み替え）。
          国内の入社者のおよそ3人に1人が他社・他職種の経験者という水準です。
          同報告書では、提出会社と最大人員会社で初任給を2023年から4年連続で引き上げたと記載しています。
          提出会社（ソニーグループ㈱）の平均年間給与は{YUHO.salary.toLocaleString("ja-JP")}円（{YUHO.employees.toLocaleString("ja-JP")}人・平均{YUHO.age}歳）です。
        </p>

        <h2>第二新卒でソニーを目指すときの進め方</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "卒業後3年未満かを先に確認する", d: "新卒採用の応募資格は、入社予定の年の4月時点で最終学歴卒業後3年未満かどうかで決まります。会社ごとに募集の年度が異なるため、自分の卒業年月と各社の基準日を照らし合わせます。" },
            { t: "経験者採用は求人ごとの必須経験を確認する", d: "経験者採用は「第二新卒応募可」ですが、求人ごとに必須の経験があります。ポジションサーチは社会人経験2年以上が条件のため、社会人1〜2年目の場合は、年数の条件を満たせる時期も考えておく必要があります。" },
            { t: "応募する会社を絞り込む", d: "ソニーグループの採用は会社ごとに行われ、同じ会社で複数職種に同時応募することは控えるよう求められています。異なる会社への併願は可能なため、ソニー株式会社・半導体・ゲームなど、経験に合う会社を選んで応募します。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          ソニーへの転職の全体像は<Link href="/company/sony/" className={link}>ソニーに転職するには</Link>、第二新卒の転職全般は<Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link>にまとめています。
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
          <li><Link href="/company/sony/" className={link}>ソニーに転職するには（年収・面接対策）</Link></li>
          <li><Link href="/knowledge/sonymusic-dai2-shinsotsu/" className={link}>ソニーミュージックに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/fujitsu-dai2-shinsotsu/" className={link}>富士通に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-itsumade/" className={link}>第二新卒はいつまでか</Link></li>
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
