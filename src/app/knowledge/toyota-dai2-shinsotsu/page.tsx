import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/toyota-dai2-shinsotsu/" },
  title: "トヨタに第二新卒で入れる？新卒採用は2023年4月以降の卒業なら対象・キャリア採用75件のうち「第二新卒歓迎」は1件【公式採用ページで確認】",
  description:
    "トヨタ自動車に第二新卒で入れるかを、公式の新卒採用・キャリア採用ページと有価証券報告書で確認しました。新卒採用の対象は2023年4月〜2027年3月の卒業者です。キャリア採用75件の経験年数、中途採用人数の推移、平均年間給与約1,006万円も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "トヨタに第二新卒で入れる？新卒採用・キャリア採用の条件を公式採用ページで確認",
    description: "新卒採用は2023年4月以降の卒業者が対象です。キャリア採用の求人と中途採用人数も掲載しています。",
  },
};

const CHECKED = "2026年12月8日";
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");

// トヨタ自動車 有価証券報告書（2026年3月期・提出会社・2026年3月31日現在）
const YUHO = { employees: 73133, age: 40.5, tenure: 15.1, salary: 10060464 };

// Sustainability Data Book 2026（単体）
const HIRE = [
  { y: "2023年度", all: 934, mid: 410 },
  { y: "2024年度", all: 1928, mid: 869 },
  { y: "2025年度", all: 2428, mid: 996 },
];

// 採用サイト「数字で見るトヨタ」新卒・キャリア採用比率（当社実績）
const RATIO = [
  { y: "2022年度", shin: 53, car: 47 },
  { y: "2023年度", shin: 51, car: 49 },
  { y: "2024年度", shin: 51, car: 49 },
];

const CAREER_TOTAL = 75;
// キャリア採用75件の応募資格欄にある「N年以上」の最小値（当社サイトで集計・目安）
const YEARS = [
  { k: "2年以上", v: 2 },
  { k: "3年以上", v: 12 },
  { k: "5年以上", v: 7 },
  { k: "年数の記載なし", v: 54 },
];

const faq = [
  {
    q: "トヨタは第二新卒でも応募できますか？",
    a: "卒業時期によっては新卒採用に応募できます。2027年度入社の新卒採用（事務職・技術職）の応募資格は、国内の大学・大学院・高専の場合「2023年4月から2027年3月までに卒業（見込）・修了（見込）の方」です。ただし、新卒採用ページには既卒者・就業経験者の応募についての明記はありませんでした。応募前に採用窓口で確認してください。",
  },
  {
    q: "2023年3月以前に卒業した場合はどうなりますか？",
    a: "新卒採用の卒業時期の条件に入らないため、キャリア採用への応募になります。キャリア採用のFAQでは「応募や選考にあたり、年齢・性別・国籍等は一切問いません」とされ、共通の募集要項に経験年数の条件はありません。ただし、求人ごとに必須の経験が書かれています。",
  },
  {
    q: "トヨタのキャリア採用に第二新卒向けの求人はありますか？",
    a: `${CHECKED}時点で、キャリア採用の求人${CAREER_TOTAL}件のうち、求人名に「第二新卒歓迎」と書かれたものは「《第二新卒歓迎》知的財産業務全般」の1件でした。ただし同じ求人の必須条件には「企業での知的財産実務経験5年以上」とも書かれています。ほかに「社会人経験（目安：1〜5年程度）」を必須条件とする求人（情報セキュリティ・機密情報管理活動の推進）がありました。`,
  },
  {
    q: "トヨタの新卒の初任給はいくらですか？",
    a: "2026年度実績で、総合職（事務職・技術職）は学部卒業相当が月給27万5000円、修士修了相当が月給30万円、高専卒業が月給23万3000円です。業務職は大学卒業で月給21万円です。年間休日は121日（2026年度）、時間外労働は月平均20時間と記載されています。",
  },
  {
    q: "トヨタの平均年収はいくらですか？",
    a: `有価証券報告書（2026年3月期）では、提出会社の平均年間給与は${n(YUHO.salary)}円（平均年齢${YUHO.age}歳・平均勤続年数${YUHO.tenure}年・${n(YUHO.employees)}人）です。賞与と基準外賃金を含みます。`,
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "トヨタ自動車 新卒採用 募集要項（応募資格・初任給・年間休日）", url: "https://recruit.toyota/saiyo/info/" },
  { label: "トヨタ自動車 新卒採用 FAQ", url: "https://recruit.toyota/saiyo/faq/" },
  { label: "トヨタ自動車 キャリア採用 募集要項", url: "https://recruit.toyota/career/info/" },
  { label: "トヨタ自動車 キャリア採用 FAQ（年齢・異業種・選考期間）", url: "https://recruit.toyota/career/faq/" },
  { label: "トヨタ自動車 キャリア採用 求人一覧", url: "https://toyota-career.snar.jp/index.aspx" },
  { label: "トヨタ自動車 採用サイト 数字で見るトヨタ（新卒・キャリア採用比率・定着率）", url: "https://recruit.toyota/figure/" },
  { label: "トヨタ自動車 Sustainability Data Book 2026（採用人数・中途採用人数）", url: "https://global.toyota/pages/global_toyota/sustainability/report/sdb/sdb26_jp.pdf" },
  { label: "トヨタ自動車 有価証券報告書（2026年3月期）", url: "https://global.toyota/pages/global_toyota/ir/library/securities-report/archives/archives_2026_03.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "トヨタに第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            トヨタに第二新卒で入れる？新卒採用は2023年4月以降の卒業なら対象・キャリア採用75件のうち「第二新卒歓迎」は1件【公式採用ページで確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "2023年4月〜", l: "新卒採用（2027年度入社）の卒業時期の条件（〜2027年3月）" },
              { v: `${CAREER_TOTAL}件`, l: `キャリア採用の掲載求人（${CHECKED}）` },
              { v: "996人", l: "中途採用人数（2025年度・単体）" },
              { v: `${Math.round(YUHO.salary / 10000)}万円`, l: "平均年間給与（有価証券報告書・提出会社）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            トヨタ自動車の2027年度入社の新卒採用（事務職・技術職）は、<strong>「2023年4月から2027年3月までに卒業（見込）・修了（見込）の方」</strong>が対象です。卒業後3年程度までの第二新卒の多くはこの範囲に入ります。ただし新卒採用ページには、既卒者・就業経験者の応募についての明記はありませんでした。
            2023年3月以前に卒業した方はキャリア採用への応募になり、{CHECKED}時点の求人{CAREER_TOTAL}件のうち求人名に「第二新卒歓迎」とあるものは1件でした。
          </p>
          <p className="text-xs text-text-muted mt-3">
            トヨタ自動車の採用サイト・キャリア採用の求人一覧・Sustainability Data Book・有価証券報告書は、いずれも{CHECKED}に確認しました。募集の内容は随時変わります。
          </p>
        </div>

        <h2>卒業時期と経験で決まる応募区分</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">あなたの状況</th>
                <th className="p-3 text-left">応募区分</th>
                <th className="p-3 text-left rounded-tr-lg">公式の記載</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3">国内の大学・大学院・高専を2023年4月〜2027年3月に卒業</td>
                <td className="p-3 font-bold text-navy">新卒採用（2027年度入社）の卒業時期の条件に入る</td>
                <td className="p-3 text-text-secondary">「2023年4月から2027年3月までに卒業（見込）・修了（見込）の方」（海外大学は2027年9月まで）。就業経験の扱いは明記なし</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">2023年3月以前に卒業</td>
                <td className="p-3 font-bold text-navy">キャリア採用（求人別）</td>
                <td className="p-3 text-text-secondary">「応募や選考にあたり、年齢・性別・国籍等は一切問いません」（キャリア採用FAQ）。求人ごとに必須の経験を記載</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">博士課程を修了</td>
                <td className="p-3 font-bold text-navy">キャリア採用（通年）</td>
                <td className="p-3 text-text-secondary">「博士卒の方はキャリア採用での選考（通年）となります」（新卒募集要項）</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※トヨタ自動車 新卒採用 募集要項・キャリア採用 FAQ（{CHECKED}確認）。新卒採用の業務職（一般職）も卒業時期の条件は同じです。</p>
        <p className="mb-10">
          新卒採用の初任給（2026年度実績）は、総合職の学部卒業相当で月給27万5000円、修士修了相当で月給30万円です。年間休日は121日（2026年度）です。
          新卒採用のFAQには「明確な必要スキルはございません」「ご自身の学部によらず、すべての職種ご応募ができます」とあり、社会人経験の短い方にとってはキャリア採用より条件を満たしやすい応募区分です。ただし、在職中・就業経験ありの方の扱いが明記されていないため、応募前に確認することをおすすめします。
        </p>

        <h2>キャリア採用の求人と必須経験</h2>
        <p className="mb-4">{CHECKED}時点で、キャリア採用の求人一覧には{CAREER_TOTAL}件が掲載されていました。各求人の応募資格欄にある「N年以上」の記載を当サイトで数えた結果です。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">必須条件に書かれた経験年数（最小値）</th>
                <th className="p-3 text-right rounded-tr-lg">求人数</th>
              </tr>
            </thead>
            <tbody>
              {YEARS.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right">{x.v}件</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※トヨタ自動車 キャリア採用 求人一覧の75件の詳細ページから当サイトで集計（{CHECKED}）。全角数字・「程度以上」の表記も含めて数えていますが、表記の揺れで数え漏れがある可能性があるため、目安としてご覧ください。「年数の記載なし」には、年数ではなく業務経験の内容で条件を書いている求人が含まれます。
        </p>
        <ul className="mb-4">
          <li>「《第二新卒歓迎》知的財産業務全般」：必須条件に「企業での知的財産実務経験5年以上」「※第二新卒も歓迎」が併記され、TOEIC730点以上も必須。想定年収5,000,000円～15,700,000円（メンバー相当は5,000,000円～）</li>
          <li>「情報セキュリティ・機密情報管理活動の推進」：必須条件は「社会人経験（目安：1〜5年程度）」。想定年収（メンバー相当）は5,000,000円～</li>
        </ul>
        <p className="mb-10">
          求人名に「第二新卒」と書かれたものは1件だけで、その求人も必須条件に5年以上の実務経験が書かれており、記載どおりに読むと社会人経験の浅い方には条件が厳しい内容です。一方で、社会人経験1〜5年程度を目安とする求人もあります。
          キャリア採用のFAQでは「半数以上の方が異業種から転職されています」とされ、選考は書類提出から合格まで1〜2か月程度です。過去1年以内に同じ職種で不合格になった場合、再応募は控えるよう案内されています。
        </p>

        <h2>キャリア採用比率と中途採用人数</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className="p-3 text-right">新卒</th>
                <th className="p-3 text-right rounded-tr-lg">キャリア</th>
              </tr>
            </thead>
            <tbody>
              {RATIO.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right">{x.shin}%</td>
                  <td className="p-3 text-right">{x.car}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-6">※トヨタ自動車 採用サイト「数字で見るトヨタ」新卒キャリア採用比率（当社実績・{CHECKED}確認）。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className="p-3 text-right">採用人数（単体）</th>
                <th className="p-3 text-right rounded-tr-lg">中途採用人数（単体）</th>
              </tr>
            </thead>
            <tbody>
              {HIRE.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right">{n(x.all)}人</td>
                  <td className="p-3 text-right">{n(x.mid)}人</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※トヨタ自動車 Sustainability Data Book 2026（2026年9月更新）。資料には一部の項目で有価証券報告書と定義が異なる旨の注記があり、「採用人数」に中途採用が含まれるかは明記されていないため、当サイトでは新卒の人数を差し引きで計算していません。
        </p>
        <p className="mb-10">
          中途採用人数は2023年度の410人から2025年度の996人へ、2年で2倍以上に増えています。採用サイトでは、キャリア入社者の約70%が他業界からの転職で、職種は約50%がソフトウェアエンジニア（2022〜2024年度平均）とされています。
          入社3年の定着率（事技・業務職・2021〜2024年度平均）は新卒98.0%、新卒＋キャリア97.7%です。有価証券報告書（2026年3月31日現在）の提出会社の従業員数は{n(YUHO.employees)}人、平均年齢{YUHO.age}歳、平均勤続年数{YUHO.tenure}年、平均年間給与{n(YUHO.salary)}円です。
        </p>

        <h2>第二新卒でトヨタを目指すときの進め方</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "卒業時期が新卒採用の条件に入るかを確認する", d: "2027年度入社の新卒採用は、国内の大学・大学院・高専を2023年4月から2027年3月までに卒業した方が対象です。就業経験がある場合の扱いは募集要項に書かれていないため、応募前に採用窓口へ確認してください。" },
            { t: "条件に入らなければキャリア採用の必須条件を一つずつ読む", d: "キャリア採用は求人ごとに必須の経験が違います。経験年数の記載がない求人や、社会人経験1〜5年程度を目安とする求人もあるため、職種名だけで判断せず応募資格の欄まで確認するのが確実です。" },
            { t: "異業種での経験を職種の必須条件に結びつけて整理する", d: "キャリア入社者の約70%は他業界からの転職です。今の仕事で使っている技術・業務の経験が、どの求人の必須条件に当てはまるかを書き出しておくと、書類の準備が進めやすくなります。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          トヨタの中途採用全般は<Link href="/company/toyota/" className={link}>トヨタ自動車への転職ガイド</Link>、第二新卒の転職全般は<Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link>にまとめています。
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
          <li><Link href="/company/toyota/" className={link}>トヨタ自動車への転職ガイド</Link></li>
          <li><Link href="/knowledge/nintendo-dai2-shinsotsu/" className={link}>任天堂に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/sony-dai2-shinsotsu/" className={link}>ソニーに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
          <li><Link href="/company/toppan/" className={link}>TOPPANの年収</Link></li>
          <li><Link href="/age/20s/" className={link}>20代の転職エージェント比較</Link></li>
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
