import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/marubeni-dai2-shinsotsu/" },
  title: "丸紅に第二新卒で入れる？就業経験があればキャリア採用・無ければ既卒でも新卒採用【公式採用ページで確認】",
  description:
    "丸紅に第二新卒で応募する場合の採用区分を、公式採用ページと有価証券報告書で確認しました。就業経験がある人はキャリア採用（通年・ポジション別）、就業経験がない既卒者は新卒採用の対象です。掲載中の募集10件の必須経験年数、新卒・キャリア採用者数の推移、平均年間給与1,784万円も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "丸紅に第二新卒で入れる？採用区分を公式採用ページで確認",
    description: "就業経験の有無で新卒採用とキャリア採用に分かれます。募集ごとの必須経験年数も掲載しています。",
  },
};

const CHECKED = "2026年12月2日";
const link = "text-teal font-bold hover:underline";

// 丸紅 サステナビリティサイト 社会データ（丸紅単体）採用者数
const HIRES = [
  { y: "2024年3月期", newGrad: 114, career: 43 },
  { y: "2025年3月期", newGrad: 77, career: 47 },
  { y: "2026年3月期", newGrad: 104, career: 32 },
];
// 同 社員の入社区分別人数（2026年3月期末・正社員）
const BY_ENTRY = { total: 3918, newGrad: 3238, career: 639, other: 41 };

// 第102期 有価証券報告書（2026年3月31日現在・提出会社）
const YUHO = { employees: 4225, age: 42.5, tenure: 17.8, salary: 17843699 };

// キャリア採用 募集部署一覧（HRMOS・公式採用ページから遷移）に掲載中の募集の必須応募要件（2026年12月2日時点）
const JOBS = [
  { dept: "営業経理部", req: "会計・税務に関する実務経験 2年程度以上" },
  { dept: "軽金属部", req: "社会人経験 数年〜6年程度" },
  { dept: "金属部門", req: "企業での3〜15年程度の業務経験・TOEIC 730点以上" },
  { dept: "金属資源開発部", req: "鉱山現場での経験 3年以上" },
  { dept: "経理部", req: "実務経験 9〜13年程度" },
  { dept: "エアロスペース・モビリティ部門", req: "業務経験 10〜15年程度" },
  { dept: "監査部", req: "監査法人等での経験 通算15〜20年程度" },
  { dept: "原子燃料部", req: "業界経験は問わない（新規事業開発・投資/M&Aの経験）" },
  { dept: "ブランド・リテール事業部", req: "年数の記載なし（財務・会計・税務・M&A法務の実務知識）" },
  { dept: "企業投資部", req: "年数の記載なし（M&A業務の実務経験）" },
];

const faq = [
  {
    q: "丸紅に第二新卒の採用枠はありますか？",
    a: "公式採用ページに「第二新卒」という名前の採用枠は見当たりません。採用FAQのキャリア採用の項目に「第二新卒でも応募資格はありますか？」という質問があり、「就労経験（実務経験）がある方であれば、ご応募いただけます」と回答されています。就業経験がある人はキャリア採用（通年・ポジション別）への応募になります。",
  },
  {
    q: "既卒でも丸紅の新卒採用に応募できますか？",
    a: "2027年入社のオープン採用の応募資格には「※既卒の方も応募可能です」と記載されています。ただし「就業経験がない方」が条件で、新卒採用のFAQでも「過去に就業経験がある場合はキャリア採用の対象となります」とされています。卒業後の年数の上限は記載されていません。",
  },
  {
    q: "社会人1〜3年目でも丸紅のキャリア採用に応募できますか？",
    a: `キャリア採用は「募集部署ごとに応募条件が異なります」とされ、共通の経験年数の条件は記載されていません。${CHECKED}時点で掲載中の10件では、必須の経験年数が最も短いのは営業経理部の「会計・税務に関する実務経験 2年程度以上」、次いで軽金属部の「社会人経験 数年〜6年程度」でした。募集部署は随時変わるため、応募時点の募集要項を確認する必要があります。`,
  },
  {
    q: "丸紅の平均年収はいくらですか？",
    a: `第102期 有価証券報告書（2026年3月31日現在）では、提出会社の平均年間給与は${YUHO.salary.toLocaleString("ja-JP")}円、平均年齢${YUHO.age}歳、平均勤続年数${YUHO.tenure}年です。新卒の初任給は、2027年入社のオープン採用の募集要項で大卒350,000円・院卒385,000円と記載されています。`,
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "丸紅 新卒採用 オープン採用（2027年入社・応募資格・初任給）", url: "https://www.marubeni-recruit.com/new-graduate/open" },
  { label: "丸紅 採用FAQ（新卒採用・キャリア採用）", url: "https://www.marubeni-recruit.com/recruit-info/faq" },
  { label: "丸紅 キャリア採用（通年/ポジション別）募集要項・選考ステップ", url: "https://www.marubeni-recruit.com/mid-career/entry" },
  { label: "丸紅 キャリア採用 募集部署一覧（HRMOS）", url: "https://hrmos.co/pages/marubeni-career/jobs" },
  { label: "丸紅 新卒採用 キャリアビジョン採用", url: "https://www.marubeni-recruit.com/new-graduate/career-vision" },
  { label: "丸紅 サステナビリティ 社会データ（採用者数・入社区分別人数）", url: "https://marubeni.disclosure.site/ja/themes/28/" },
  { label: "EDINET 丸紅 第102期 有価証券報告書（2026年6月12日提出・S100YAY4）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YAY4.pdf" },
];

const th = "p-3 text-right";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "丸紅に第二新卒で入れるか" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            丸紅に第二新卒で入れる？就業経験があればキャリア採用・無ければ既卒でも新卒採用【公式採用ページで確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "キャリア採用", l: "就業経験がある人の応募区分（通年・ポジション別）" },
              { v: "2年程度以上", l: `掲載中の募集で最も短い必須経験年数（${CHECKED}）` },
              { v: `${HIRES[2].career}人`, l: "キャリア採用者数（2026年3月期・単体）" },
              { v: `${(YUHO.salary / 10000).toFixed(0)}万円`, l: "平均年間給与（有価証券報告書）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            丸紅には「第二新卒」という名前の採用枠はなく、<strong>就業経験がある人はキャリア採用、就業経験がない人は既卒でも新卒採用</strong>の対象です。
            公式の採用FAQでも、第二新卒について「就労経験（実務経験）がある方であれば、ご応募いただけます」と回答されています。
            キャリア採用は部署ごとの募集で、{CHECKED}時点で掲載中の10件の必須経験年数は最短で「2年程度以上」でした。社会人1〜2年目の場合は、応募できる募集が限られる点に注意が必要です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            丸紅の採用ページ・募集部署一覧・サステナビリティサイト・有価証券報告書は、いずれも{CHECKED}に確認しました。募集部署と応募条件は随時変わります。
          </p>
        </div>

        <h2>就業経験の有無で決まる応募区分</h2>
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
                <td className="p-3">大学・大学院を卒業し、就業経験がない（既卒）</td>
                <td className="p-3 font-bold text-navy">新卒採用（オープン採用など）</td>
                <td className="p-3 text-text-secondary">「※既卒の方も応募可能です」「就業経験がない方」（2027年入社 募集要項）</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">就業経験がある（第二新卒を含む）</td>
                <td className="p-3 font-bold text-navy">キャリア採用（通年/ポジション別）</td>
                <td className="p-3 text-text-secondary">「過去に就業経験がある場合はキャリア採用の対象となります」（採用FAQ）</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3">就業経験が通算2年未満で、司法修習に参加予定</td>
                <td className="p-3 font-bold text-navy">キャリアビジョン採用（法務・コンプライアンス部）</td>
                <td className="p-3 text-text-secondary">「就業経験が通算2年未満の方」「第80期司法修習に参加予定の方」（2026年11月23日締切）</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※丸紅 新卒採用 オープン採用・採用FAQ・キャリアビジョン採用（法務・コンプライアンス部）のページ（{CHECKED}確認）。新卒採用の内容は2027年入社の募集で、オープン採用の受付は終了しています。
        </p>
        <p className="mb-10">
          新卒採用の応募資格は「2027年7月末までに四年制大学または大学院を卒業・修了見込みである方」で、既卒も応募でき、卒業後の年数の上限は記載されていません。
          一方で「就業経験がない方」が条件のため、一度就職した人は新卒採用には応募できず、キャリア採用に応募することになります。
          新卒採用の選考は、エントリー・書類選考・AIケース面接と1次面接・2次面接・最終面接の流れで、初任給は大卒350,000円・院卒385,000円です。
        </p>

        <h2>キャリア採用の募集と必須経験年数（掲載中の10件）</h2>
        <p className="mb-4">
          キャリア採用は「募集部署ごとに応募条件が異なります。また、募集対象となる部署は随時変更しています」とされています。公式採用ページから遷移する募集部署一覧に{CHECKED}時点で掲載されていた10件の必須応募要件は次のとおりです。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">募集部署</th>
                <th className="p-3 text-left rounded-tr-lg">必須応募要件のうち経験に関する記載（要約）</th>
              </tr>
            </thead>
            <tbody>
              {JOBS.map((x) => (
                <tr key={x.dept} className="border-b border-gray-100">
                  <td className="p-3 whitespace-nowrap">{x.dept}</td>
                  <td className="p-3">{x.req}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※丸紅 キャリア採用 募集部署一覧（HRMOS）の各募集要項（{CHECKED}確認）。このほかにキャリア登録の受付が掲載されています。募集は随時変わります。
        </p>
        <p className="mb-10">
          掲載中の募集はいずれも特定分野の実務経験を求めるもので、社会人経験そのものを要件にしたのは軽金属部の「社会人経験 数年〜6年程度」でした。
          選考はエントリー・書類選考・適性検査（Web）・複数回の面接・内定の流れで、処遇は「キャリア・能力を考慮の上、職務・職責に基づき当社規程により決定」、試用期間は6か月です。
          希望に合う募集が出たときに案内を受けたい場合は、公式ページのキャリア登録を利用できます。
          採用ページでは、本社課長職に占めるキャリア採用者の割合は約2割と記載されています。
        </p>

        <h2>新卒採用とキャリア採用の人数の推移</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className={th}>新卒採用</th>
                <th className={th}>キャリア採用</th>
                <th className="p-3 text-right rounded-tr-lg">キャリア採用の割合</th>
              </tr>
            </thead>
            <tbody>
              {HIRES.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.newGrad}人</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.career}人</td>
                  <td className="p-3 text-right whitespace-nowrap">{((x.career / (x.newGrad + x.career)) * 100).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※丸紅 サステナビリティサイト 社会データ（丸紅単体・{CHECKED}確認）。採用サイトの「数字で知る丸紅」には2025年3月期の比率（新卒62.1%・キャリア37.9%）が掲載されています。
        </p>
        <p className="mb-10">
          キャリア採用者数は年間30〜40人台で、2026年3月期は{HIRES[2].career}人（採用全体の{((HIRES[2].career / (HIRES[2].newGrad + HIRES[2].career)) * 100).toFixed(1)}%）でした。
          2026年3月期末の正社員{BY_ENTRY.total.toLocaleString("ja-JP")}人のうち、新卒入社は{BY_ENTRY.newGrad.toLocaleString("ja-JP")}人（{((BY_ENTRY.newGrad / BY_ENTRY.total) * 100).toFixed(1)}%）、キャリア入社は{BY_ENTRY.career}人（{((BY_ENTRY.career / BY_ENTRY.total) * 100).toFixed(1)}%・派遣からの転換を含む）です。
          新卒採用が中心の会社で、キャリア採用は部署ごとに必要な経験を持つ人を採る形のため、第二新卒で応募する場合は自分の経験に合う募集が出ているかを先に確認することが重要です。
        </p>

        <h2>第二新卒で丸紅を目指すときの進め方</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "就業経験がなければ新卒採用を検討する", d: "卒業後に就職していない既卒者は、新卒採用に応募できます。卒業後の年数の上限は記載されていないため、次の年度の募集要項で応募資格と締切を確認します。" },
            { t: "就業経験があれば募集部署一覧を定期的に確認する", d: "キャリア採用は通年で、募集部署が随時変わります。営業経理部（会計・税務 2年程度以上）のように、専門分野の実務が2年程度あれば応募できる募集もあります。今の仕事で積める経験が、どの部署の要件に近いかを確認しておくと準備が進めやすくなります。" },
            { t: "経験の浅いうちは他の総合商社や関連会社も比べる", d: "社会人1〜2年目で丸紅の募集要件に届かない場合は、総合商社各社の採用区分や、丸紅グループ各社の採用も比較対象になります。若手向けの求人を扱う転職エージェントに、経験年数で応募できる求人を確認してもらう方法もあります。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          丸紅の年収・中途採用の全体像は<Link href="/company/marubeni/" className={link}>丸紅への転職</Link>、総合商社の年収比較は<Link href="/company/shosha-salary/" className={link}>総合商社の年収</Link>、若手向けのエージェントは<Link href="/age/20s/" className={link}>20代の転職エージェント比較</Link>にまとめています。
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
          <li><Link href="/knowledge/itochu-dai2-shinsotsu/" className="text-teal font-bold hover:underline">伊藤忠商事に第二新卒で入れるか</Link></li>
          <li><Link href="/company/marubeni/" className={link}>丸紅への転職は難しい？中途採用・平均年収</Link></li>
          <li><Link href="/company/shosha-salary/" className={link}>総合商社の年収比較</Link></li>
          <li><Link href="/knowledge/nttdata-dai2-shinsotsu/" className={link}>NTTデータに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/cyberagent-dai2-shinsotsu/" className={link}>サイバーエージェントに第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-consul/" className={link}>第二新卒でコンサルに転職できるか</Link></li>
          <li><Link href="/knowledge/agent-urajijo/" className={link}>転職エージェントの裏事情（手数料と規制）</Link></li>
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
