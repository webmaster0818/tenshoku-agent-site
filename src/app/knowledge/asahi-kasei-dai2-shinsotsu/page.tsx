import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/asahi-kasei-dai2-shinsotsu/" },
  title: "旭化成に第二新卒で入れる？新卒採用は社会人経験があっても応募可・キャリア採用60件の必要な経験年数を集計【公式で確認】",
  description:
    "旭化成に第二新卒で応募する方法を公式採用サイトで確認しました。新卒採用は既卒・社会人経験者も応募できます。キャリア採用は即戦力が前提で、公開求人60件の必要な経験年数を全件集計しました。キャリア採用数と比率の推移も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "旭化成に第二新卒で入れる？新卒採用の条件とキャリア採用60件の経験年数",
    description: "新卒採用の応募条件、キャリア採用60件の必要な経験年数の集計、キャリア採用数と比率の推移を掲載しています。",
  },
};

const CHECKED = "2026年12月21日";
const link = "text-teal font-bold hover:underline";

// HRMOS 旭化成グループ キャリア採用（正社員60件）の「必要な業務経験/スキル」欄に書かれた最も長い年数
const YEARS = [
  { k: "1年以上", n: 2 },
  { k: "2年以上", n: 4 },
  { k: "3年以上", n: 25 },
  { k: "4年以上", n: 1 },
  { k: "5年以上", n: 12 },
  { k: "6年以上", n: 1 },
  { k: "7年以上", n: 1 },
  { k: "年数の記載なし（業務経験は必須）", n: 14 },
];
const TOTAL = YEARS.reduce((s, x) => s + x.n, 0);

// ESGデータ「採用・離職」（旭化成ほか国内主要6社）
const HIRE = [
  { y: "2021年度", newG: 460, car: 345, ratio: "42.9%" },
  { y: "2022年度", newG: 425, car: 378, ratio: "47.1%" },
  { y: "2023年度", newG: 436, car: 362, ratio: "45.4%" },
  { y: "2024年度", newG: 515, car: 286, ratio: "35.3%" },
  { y: "2025年度", newG: 382, car: 257, ratio: "40.2%" },
];

const faq = [
  {
    q: "旭化成に第二新卒の採用枠はありますか？",
    a: "「第二新卒採用」という名称の枠は、当サイトが確認した採用サイトと公開求人60件にはありませんでした。キャリア採用FAQでは「第二新卒でも応募できますか」という質問に「原則としてご入社頂いた後に即戦力としてご活躍頂ける方を求めています。皆さまの社会人としてのキャリアを重視して選考を行わせて頂きます」と回答しています。",
  },
  {
    q: "社会人経験があっても新卒採用に応募できますか？",
    a: "応募できます。総合職の新卒採用FAQで、社会人経験がある場合も既に大学を卒業している場合も「ご応募可能です」と回答しています。ただし既卒者については「もし就業経験があり、中途採用の募集要項に合致する場合はそちらにご応募ください」と添えられています。",
  },
  {
    q: "キャリア採用で経験1〜2年でも応募できる求人はありますか？",
    a: "2026年12月21日に確認した公開求人60件のうち、必要な業務経験の年数が1年以上の求人は2件、2年以上の求人は4件でした。電力設備の運転経験1年以上、医薬品の安全管理業務経験1年以上、工場やプラントでの設備関連の経験2年以上などです。",
  },
  {
    q: "キャリア採用で複数の求人に応募できますか？",
    a: "キャリア採用FAQでは「複数のポジションへのご応募はご遠慮いただいております」としたうえで、応募者は「可能性のあるすべてのポジションで選考させていただきます」と回答しています。学歴や年齢の制限は設けておらず、通年で採用活動を行っています。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "旭化成 新卒採用 募集要項（総合職・応募対象者・初任給）", url: "https://www.asahi-kasei-jobs.com/newgrads/recruit/guide.html" },
  { label: "旭化成 新卒採用 よくある質問（総合職）", url: "https://www.asahi-kasei-jobs.com/newgrads/recruit/faq.html" },
  { label: "旭化成 キャリア採用 よくある質問", url: "https://www.asahi-kasei-jobs.com/career/faq/index.html" },
  { label: "旭化成グループ キャリア採用 求人一覧（HRMOS）", url: "https://hrmos.co/pages/asahi-kasei/jobs" },
  { label: "旭化成 ESGデータ（採用・離職）", url: "https://www.asahi-kasei.com/jp/sustainability/esg_data" },
];

export default function Page() {
  const shortN = YEARS[0].n + YEARS[1].n;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "旭化成に第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            旭化成に第二新卒で入れる？新卒採用は社会人経験があっても応募可・キャリア採用60件の必要な経験年数を集計【公式で確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "応募できる", l: "社会人経験のある人の新卒採用（総合職）への応募" },
              { v: "即戦力が原則", l: "キャリア採用FAQの第二新卒への回答" },
              { v: `${shortN}件`, l: `キャリア採用${TOTAL}件のうち必要な経験が1〜2年以上の求人` },
              { v: "40.2%", l: "キャリア採用比率（2025年度・国内主要6社）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            旭化成には「第二新卒採用」という名称の枠はありませんが、<strong>総合職の新卒採用は社会人経験があっても応募できます</strong>。
            キャリア採用は<strong>「即戦力としてご活躍頂ける方」が原則</strong>で、公開求人{TOTAL}件のうち必要な業務経験が1〜2年以上の求人は{shortN}件、3年以上が中心でした。
            社会人経験が浅い人は、新卒採用（2028年3月までの卒業予定者が対象）か、経験年数の短い求人を選ぶことになります。
          </p>
          <p className="text-xs text-text-muted mt-3">
            旭化成の採用サイト（新卒・キャリア）・HRMOSの求人一覧・ESGデータは、いずれも{CHECKED}に確認しました。求人の掲載は随時変わります。
          </p>
        </div>

        <h2>新卒採用とキャリア採用の応募条件</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left">新卒採用（総合職・28年度）</th>
                <th className="p-3 text-left rounded-tr-lg">キャリア採用</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold text-navy">応募対象</td>
                <td className="p-3 text-text-secondary">「2028年3月までに大学もしくは大学院を卒業予定の方が対象です。」</td>
                <td className="p-3 text-text-secondary">「学歴や年齢等の制限は設けておりません。」通年採用</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold text-navy">社会人経験のある人</td>
                <td className="p-3 text-text-secondary">「ご応募可能です。」（既卒で就業経験があり中途の募集要項に合う場合は中途へ）</td>
                <td className="p-3 text-text-secondary">「社会人としてのキャリアを重視して選考」</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold text-navy">初任給</td>
                <td className="p-3 text-text-secondary">大卒300,000円・修士320,000円・博士380,000円（2026年6月改訂）</td>
                <td className="p-3 text-text-secondary">求人ごとに記載</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold text-navy">応募の制限</td>
                <td className="p-3 text-text-secondary">—</td>
                <td className="p-3 text-text-secondary">複数ポジションへの応募は不可（可能性のある全ポジションで選考）。書類選考は約2週間</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※旭化成 新卒採用 募集要項・よくある質問、キャリア採用 よくある質問（{CHECKED}確認）。</p>
        <p className="mb-10">
          新卒採用の募集要項は卒業時期の上限だけを示しており、社会人経験の有無で応募を制限していません。FAQでも、在学中で社会人経験がある人、既に大学を卒業している人のいずれも「ご応募可能です」と回答しています。
          一方、既卒で就業経験があり、中途採用の募集要項にも合う人には中途採用への応募を勧めています。新卒の採用予定数は「個別での採用数等の情報公開は控えさせていただいております」とされています。
        </p>

        <h2>キャリア採用{TOTAL}件の必要な経験年数</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">必要な業務経験の年数</th>
                <th className="p-3 text-right">件数</th>
                <th className="p-3 text-right rounded-tr-lg">割合</th>
              </tr>
            </thead>
            <tbody>
              {YEARS.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{x.k}</td>
                  <td className="p-3 text-right">{x.n}件</td>
                  <td className="p-3 text-right">{Math.round((x.n / TOTAL) * 100)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※旭化成グループのキャリア採用求人一覧（HRMOS・「正社員 (60)」）の{TOTAL}件を{CHECKED}に全件開き、「必要な業務経験/スキル」欄に書かれた年数のうち最も長いものを当サイトで集計。「望ましい業務経験」の年数は含めていません。対象は旭化成・旭化成メディカル・旭化成セラピューティクスなどグループ各社の求人です。
        </p>
        <p className="mb-10">
          最も多いのは「3年以上」の{YEARS[2].n}件で、5年以上を求める求人も{YEARS[4].n + YEARS[5].n + YEARS[6].n}件ありました。
          1〜2年以上で応募できる{shortN}件は、電力設備の運転経験（1年以上・2級以上のボイラー技士が必須）、医薬品の安全管理業務経験（1年以上）、工場やプラントでの設備・機械系の経験（2年以上）、検査・分析・品質管理の経験（2年以上）など、工場・プラント系の職種が中心です。
          設備系の求人には「出身業界不問」「化学業界経験必須ではありません」と書かれたものもあり、他業界の工場で働いた経験を生かせます。
        </p>

        <h2>新卒採用数・キャリア採用数の推移</h2>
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
              {HIRE.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right">{x.newG}名</td>
                  <td className="p-3 text-right">{x.car}名</td>
                  <td className="p-3 text-right">{x.ratio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※旭化成 ESGデータ「採用・離職」（{CHECKED}確認）。対象範囲は旭化成・旭化成エレクトロニクス・旭化成ホームズ・旭化成建材・旭化成セラピューティクス・旭化成ライフサイエンスです。
        </p>
        <p className="mb-10">
          キャリア採用は年257〜378名で、採用全体に占める比率は35〜47%です。2022年度の378名をピークに減少しており、2025年度は257名でした。
          旭化成の年収や事業の概要は<Link href="/company/asahi-kasei/" className={link}>旭化成への転職ガイド</Link>、化学メーカー各社の比較は<Link href="/company/kagaku-salary/" className={link}>化学メーカーの年収ランキング</Link>にまとめています。
        </p>

        <h2>第二新卒で旭化成を目指すときの進め方</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "卒業時期が合えば新卒採用を検討する", d: "総合職の新卒採用は、社会人経験があっても応募できます。2028年3月までの卒業予定者が対象のため、既卒の人は応募できる年度を採用担当に確認してください。" },
            { t: "キャリア採用なら経験年数の短い求人を探す", d: `公開求人${TOTAL}件のうち、必要な経験が1〜2年以上の求人は${shortN}件です。工場・プラントの設備や品質管理の経験がある人は、業界不問の求人も対象になります。` },
            { t: "応募は1つに絞る", d: "キャリア採用は複数ポジションへの応募を控えるよう案内されていますが、応募者は可能性のある全ポジションで選考されます。最も経験に合う求人を1つ選んで応募してください。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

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
          <li><Link href="/company/asahi-kasei/" className={link}>旭化成への転職ガイド</Link></li>
          <li><Link href="/company/kagaku-salary/" className={link}>化学メーカーの年収ランキング</Link></li>
          <li><Link href="/knowledge/agc-dai2-shinsotsu/" className={link}>AGCに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/mitsui-bussan-dai2-shinsotsu/" className={link}>三井物産に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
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
