import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/shiseido-dai2-shinsotsu/" },
  title: "資生堂に第二新卒で入れる？新卒採用10職種の応募条件を公式で確認｜経験年数の制限がない職種は5つ",
  description:
    "資生堂に第二新卒で入れるかを公式採用サイトの募集要項で確認しました。新卒採用10職種のうち、セールス・ブランドマーケティングなど5職種は就労経験の上限を設けていません。研究開発・サプライチェーンなどは就労経験5年未満が条件です。職種ごとの条件と初任給をまとめています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "資生堂に第二新卒で入れる？新卒採用10職種の応募条件を公式で確認",
    description: "資生堂の新卒採用10職種の募集対象（就労経験・卒業時期の条件）と初任給を公式募集要項でまとめています。",
  },
};

const CHECKED = "2026年12月19日";
const R = "https://recruit.shiseido.com/recruit";
const link = "text-teal font-bold hover:underline";

function Table({ head, rows, right = true }: { head: string[]; rows: ReactNode[][]; right?: boolean }) {
  return (
    <div className="overflow-x-auto mb-4">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-navy text-white">
            {head.map((h, i) => (
              <th key={h} className={`p-3 ${i > 0 && right ? "text-right" : "text-left"}${i === 0 ? " rounded-tl-lg" : ""}${i === head.length - 1 ? " rounded-tr-lg" : ""}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, j) => (
            <tr key={j} className="border-b border-gray-100">
              {r.map((c, i) => (
                <td key={i} className={`p-3${i > 0 && right ? " text-right whitespace-nowrap" : ""}${i === 0 ? " font-bold text-navy" : ""}`}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const faq = [
  {
    q: "社会人経験があっても資生堂の新卒採用に応募できますか？",
    a: `職種によって異なります。${CHECKED}に公式採用サイトで確認したところ、セールス・ブランドマーケティング・クリエイティブ・デジタルトランスフォーメーション（総合職）と美容職の5職種は、募集対象に就労経験や卒業年の上限を書いていませんでした。研究開発・サプライチェーン・品質保証は「就労経験5年未満」、ファイナンスは「卒業後5年未満」、国内工場は「2022年3月以降に卒業」が条件です。`,
  },
  {
    q: "資生堂の新卒採用は複数の職種に応募できますか？",
    a: "できます。公式の採用FAQでは、それぞれの募集要項や選考日程などの要件を満たしていれば、他の職域と併願できると案内しています。セールスとブランドマーケティングの2028年度入社の募集要項でも、各職種の選考・イベントへの併願は可能と書かれています。",
  },
  {
    q: "資生堂の新卒の初任給はいくらですか？",
    a: "セールス（総合職）の2028年度入社の募集要項では、大学卒で月額237,890円・年額4,228,020円、修士了で月額261,310円、博士了で月額293,450円です（月額は東京都23区内の地域手当9,000円を含む）。美容職（2027年度入社）は大学卒で月額213,150円・年収367万円、国内工場（2027年度入社）は大学卒で月額215,000円です。",
  },
  {
    q: "資生堂の中途採用（キャリア採用）の求人はどこで見られますか？",
    a: `資生堂の採用情報ページから、グローバルの採用サイト（careers.shiseido.com）の日本向けページに案内されています。${CHECKED}に当サイトで日本向けのページを開いた時点では「0 件の求人を表示しています」と表示され、掲載中の求人を確認できませんでした。求人は時期によって入れ替わるため、応募を考える場合は公式サイトで最新の掲載を確認してください。`,
  },
];

const related: [string, string][] = [
  ["化粧品・日用品メーカーの年収ランキング", "/company/keshohin-salary/"],
  ["花王に第二新卒で入れるか", "/knowledge/kao-dai2-shinsotsu/"],
  ["味の素に第二新卒で入れるか", "/knowledge/ajinomoto-dai2-shinsotsu/"],
  ["第二新卒で大手企業に転職できるか", "/knowledge/dai2-shinsotsu-ote/"],
  ["第二新卒はいつまでか", "/knowledge/dai2-shinsotsu-itsumade/"],
  ["第二新卒におすすめの転職エージェント", "/type/second-new-grad/"],
];

const sources: [string, string][] = [
  ["資生堂 新卒採用 募集要項 Sales（2028年度入社）", `${R}/requirement_01_sales.html`],
  ["資生堂 新卒採用 募集要項 Brand Marketing（2028年度入社）", `${R}/requirement_01_marketing.html`],
  ["資生堂 新卒採用 募集要項 Creative（2027年度入社）", `${R}/requirement_01_creative.html`],
  ["資生堂 新卒採用 募集要項 Digital Transformation（2027年度入社）", `${R}/requirement_01_digitalmkt.html`],
  ["資生堂 新卒採用 募集要項 Research & Development（2027年度入社）", `${R}/requirement_01_rd.html`],
  ["資生堂 新卒採用 募集要項 Supply Chain（2027年度入社）", `${R}/requirement_01_supplychain.html`],
  ["資生堂 新卒採用 募集要項 Quality Assurance（2026年度入社）", `${R}/requirement_01_qualityassurance.html`],
  ["資生堂 新卒採用 募集要項 Finance（2026年度入社）", `${R}/requirement_01_finance.html`],
  ["資生堂 新卒採用 募集要項 国内工場（2027年度入社）", `${R}/requirement_02.html`],
  ["資生堂 新卒採用 募集要項 美容職（2027年度入社）", `${R}/requirement_beauty.html`],
  ["資生堂 採用FAQ", `${R}/faq.html`],
  ["資生堂 採用情報（日本）", "https://corp.shiseido.com/jp/careers/japan/"],
  ["資生堂 キャリア採用サイト（日本向けページ）", "https://careers.shiseido.com/go/Japan_JP/4563001/"],
];

export default function Page() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "資生堂に第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            資生堂に第二新卒で入れる？新卒採用は職種によって就労経験の条件が異なる
          </h1>
          <p className="text-text-secondary leading-relaxed">
            <strong>資生堂の新卒採用には、社会人経験がある方でも応募できる職種があります。</strong>公式採用サイトに掲載された新卒採用10職種の募集対象を確認したところ、セールスやブランドマーケティングなど5職種は就労経験・卒業年の上限を書いていませんでした。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            一方で、研究開発・サプライチェーン・品質保証は「就労経験5年未満」、ファイナンスは「卒業後5年未満」、国内工場は「2022年3月以降に卒業」が条件です。社会人2〜3年目の方は、いずれの職種でも条件の範囲に入ります。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、資生堂の公式採用サイトで確認した内容です。募集要項は職種ごとに対象年度が異なります（2026〜2028年度入社）。</p>
        </div>

        <h2>新卒採用10職種の募集対象</h2>
        <Table
          right={false}
          head={["職種", "掲載中の募集要項", "就労経験・卒業時期の条件"]}
          rows={[
            ["セールス（総合職）", "2028年度入社", "記載なし（4年制以上の大学を入社日までに卒業・普通自動車免許）"],
            ["ブランドマーケティング（総合職）", "2028年度入社", "記載なし（4年制以上の大学を入社日までに卒業）"],
            ["クリエイティブ（総合職）", "2027年度入社（受付終了）", "記載なし（4年制以上の大学を入社日までに卒業）"],
            ["デジタルトランスフォーメーション（総合職）", "2027年度入社（受付終了）", "記載なし（4年制以上の大学を入社時までに卒業）"],
            ["美容職", "2027年度入社", "記載なし（大学・短大・専門学校〈専門士〉などを卒業）"],
            ["研究開発（総合職）", "2027年度入社（受付終了）", "就労経験5年未満（理系の4年制以上の大学を卒業）"],
            ["サプライチェーン（総合職）", "2027年度入社（受付終了）", "就労経験5年未満（4年制以上の大学または高専を卒業）"],
            ["品質保証（総合職）", "2026年度入社（受付終了）", "就労経験5年未満（理系の4年制以上の大学を卒業）"],
            ["ファイナンス（総合職）", "2026年度入社（受付終了）", "卒業後5年未満"],
            ["国内工場（事業所限定職）", "2027年度入社（受付終了）", "2022年3月以降に卒業"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※{CHECKED}に公式採用サイトの各募集要項を当サイトで1件ずつ開き、「募集対象」の欄を転記しました。「記載なし」は、募集対象に就労経験や卒業年の上限が書かれていないことを示します。応募できることを保証するものではありません。</p>
        <p className="mb-4">
          総合職のうち、セールスとブランドマーケティングは2028年度入社の選考を採用直結型インターンシップを通じて行うと案内しています。研究開発・サプライチェーンは1月・4月・9月など複数の入社時期を設けており、既卒の方も入社時期を選べます。
        </p>
        <p className="mb-10">
          就労経験の条件がある職種でも、上限は5年未満です。社会人1〜3年目の第二新卒にあたる方は、職種ごとの受付時期に合わせて新卒採用に応募する方法があります。ただし、新卒採用は4月入社などの決まった時期が基本で、受付が終了している職種も多い点に注意が必要です。
        </p>

        <h2>初任給と働き方（公式の募集要項）</h2>
        <Table
          head={["区分", "大学卒", "修士了"]}
          rows={[
            ["セールス（総合職・2028年度）", "237,890円／年4,228,020円", "261,310円／年4,649,580円"],
            ["国内工場（2027年度）", "215,000円／年3,870,000円", "227,780円／年4,100,040円"],
            ["美容職（2027年度）", "213,150円／年収367万円", "—"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※月額。セールスの月額は東京都23区内（地域手当9,000円を含む）、年額は評価が標準達成で1年間在籍した場合の賞与を含む金額です。残業手当・通勤手当は別途支給と記載されています。</p>
        <ul className="list-disc pl-6 space-y-2 mb-10">
          <li><strong>賞与</strong>：年3回（6月・12月・翌4月）。4月入社の初年度は9か月分を按分して支給します。</li>
          <li><strong>休日</strong>：総合職は完全週休2日制・祝日で、年間休日130日（2026年度）。国内工場は129日（2025年度実績）です。</li>
          <li><strong>転勤</strong>：採用FAQでは、総合職は国内外の転勤があり、美容職・生産技術職は応募したエリア・工場での勤務が基本と説明しています。</li>
          <li><strong>平均年収</strong>：2025年12月期の有価証券報告書では、資生堂（提出会社）の平均年間給与は7,080,304円、平均年齢39.3歳です（<Link href="/company/keshohin-salary/" className={link}>化粧品・日用品メーカーの年収ランキング</Link>に掲載）。</li>
        </ul>

        <h2>応募前に確認しておきたいこと</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10">
          <li>公式採用サイトでは、資生堂を名乗る求人広告がInstagramなどで多数出ていると注意を呼びかけています。日本でSNSを通じた採用募集はLinkedInのみと案内されています。</li>
          <li>キャリア採用の求人は、グローバルの採用サイト（careers.shiseido.com）の日本向けページに案内されています。{CHECKED}の確認時点では掲載中の求人を確認できなかったため、当サイトでは件数を集計していません。</li>
          <li>同じ化粧品・日用品業界の花王の条件は、<Link href="/knowledge/kao-dai2-shinsotsu/" className={link}>花王に第二新卒で入れるか</Link>で確認できます。</li>
        </ul>

        <h2>よくある質問</h2>
        <div className="space-y-4 mb-10">
          {faq.map((f) => (
            <div key={f.q} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">Q. {f.q}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          {related.map(([t, u]) => (
            <li key={u}><Link href={u} className={link}>{t}</Link></li>
          ))}
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map(([t, u]) => (
            <li key={u}><a href={u} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{t}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
