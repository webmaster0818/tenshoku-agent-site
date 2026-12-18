import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/sonymusic-dai2-shinsotsu/" },
  title: "ソニーミュージックに第二新卒で入れる？新卒採用は「職歴のない既卒」まで、中途の公開求人17件はすべて契約社員【公式で確認】",
  description:
    "ソニーミュージックに第二新卒で入れるかを公式採用サイトで確認しました。2028年度の新卒採用は職歴（アルバイトを除く）のない既卒者までが対象で、正社員として働いた方は応募できません。中途の公開求人17件の雇用形態・未経験可の件数・給与も集計しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ソニーミュージックに第二新卒で入れる？新卒採用の応募資格と中途の公開求人17件",
    description: "ソニーミュージックグループの新卒採用の応募資格と、キャリア採用の公開求人の条件を公式サイトで確認しています。",
  },
};

const CHECKED = "2026年12月18日";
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
    q: "社会人1年目でもソニーミュージックの新卒採用に応募できますか？",
    a: "正社員として働いている方は応募できません。2028年度の募集要項では、応募資格を「2028年3月までに大学・短大・専門学校を卒業見込みの方、または既卒の方で職歴（アルバイトは除く）のない方」としています。あわせて2001年4月2日以降に生まれていることが条件です。",
  },
  {
    q: "ソニーミュージックに第二新卒向けの採用枠はありますか？",
    a: "確認した公式採用サイトに、第二新卒採用という名前の募集はありませんでした。2026年12月18日時点の中途の公開求人17件はすべて契約社員などの有期雇用で、「第二新卒」と書かれた求人もありませんでした。",
  },
  {
    q: "中途の求人に年齢制限はありますか？",
    a: "公式のよくある質問では、キャリア採用・アルバイト採用・障がい者採用は経験や専門性を見て総合的に判断するため、基本的に年齢制限はないと案内しています。新卒採用のように年齢の条件がある求人もあるため、求人ごとに確認が必要です。",
  },
  {
    q: "2028年度の新卒採用の締切はいつですか？",
    a: "エントリーの締切は2027年1月13日（水）13時です。書類選考の結果は1月20日に発表され、筆記試験は1月23日から東京・福岡・大阪で行われる予定です。選考は対面で行い、オンラインでの対応はしないと書かれています。",
  },
];

const related: [string, string][] = [
  ["ソニーに第二新卒で入れるか（ソニー株式会社など3社）", "/knowledge/sony-dai2-shinsotsu/"],
  ["ソニーに転職するには", "/company/sony/"],
  ["第二新卒で大手企業に転職できるか", "/knowledge/dai2-shinsotsu-ote/"],
  ["第二新卒はいつまでか", "/knowledge/dai2-shinsotsu-itsumade/"],
  ["リベンジ転職とは", "/knowledge/revenge-tenshoku/"],
  ["Amazonに第二新卒で入れるか", "/knowledge/amazon-dai2-shinsotsu/"],
  ["第二新卒におすすめの転職エージェント", "/type/second-new-grad/"],
];

const sources: [string, string][] = [
  ["ソニーミュージックグループ新卒採用2028 採用情報（募集要項・採用スケジュール）", "https://graduate28.saiyo.sme.co.jp/recruit-info/"],
  ["ソニーミュージックグループ新卒採用2027 募集要項", "https://graduate27.saiyo.sme.co.jp/recruit/"],
  ["ソニーミュージックグループ新卒採用2027 数字で紐解くソニーミュージック", "https://graduate27.saiyo.sme.co.jp/data/"],
  ["ソニーミュージックグループ 採用情報", "https://www.sme.co.jp/recruit/"],
  ["ソニーミュージックグループ 採用に関するよくあるご質問", "https://www.sme.co.jp/recruit/faq/"],
  ["ソニーミュージックグループ キャリア採用 職種一覧（17件）", "https://job.axol.jp/hy/c/sonymusic/job/list"],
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
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "ソニーミュージックに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ソニーミュージックに第二新卒で入れる？新卒採用は「職歴のない既卒」まで、中途の公開求人はすべて有期雇用
          </h1>
          <p className="text-text-secondary leading-relaxed">
            <strong>正社員として働いた経験がある第二新卒の方は、ソニーミュージックグループの新卒採用には応募できません。</strong>2028年度の募集要項では、既卒者の応募を「職歴（アルバイトは除く）のない方」に限っています。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            中途の入口はキャリア採用ですが、{CHECKED}時点で公開されていた求人<strong>17件はすべて契約社員などの有期雇用</strong>でした。うち9件は「未経験者でも可」などと明記しています。正社員の中途求人は、この時点では公開されていませんでした。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、ソニーミュージックグループの公式採用サイトとキャリア採用の求人ページで確認した内容です。求人は随時入れ替わります。</p>
        </div>

        <h2>ソニーグループの他社との違い</h2>
        <p>
          同じソニーグループでも、新卒採用で職歴のある方を受け入れるかどうかは会社によって異なります。当サイトが確認したソニー株式会社などの3社は、卒業後3年未満であれば職歴があっても新卒採用に応募できます（<Link href="/knowledge/sony-dai2-shinsotsu/" className={link}>ソニーに第二新卒で入れるか</Link>）。
          ソニーミュージックグループは条件が異なるため、両方を志望する方はご注意ください。
        </p>
        <Table
          right={false}
          head={["項目", "ソニーミュージックグループ（2028年度）", "ソニー株式会社ほか3社（当サイト確認分）"]}
          rows={[
            ["職歴のある既卒者", "応募できない（職歴のない既卒者のみ）", "卒業後3年未満なら応募できる"],
            ["年齢の条件", "2001年4月2日以降に生まれた方", "—"],
            ["中途の入口", "キャリア採用（確認時点の公開求人はすべて有期雇用）", "経験者採用（「第二新卒応募可」の記載あり）"],
          ]}
        />
        <p className="mb-10 text-sm text-text-secondary">年齢の条件について、ソニーミュージックグループは「若年層の長期キャリア形成のため」と理由を記載しています。</p>

        <h2>2028年度の新卒採用の応募資格と日程</h2>
        <Table
          right={false}
          head={["項目", "内容"]}
          rows={[
            ["応募資格（両方を満たす）", "①2001年4月2日以降に生まれた方 ②2028年3月までに大学（大学院を含む）・短大・専門学校（2年制以上）を卒業見込みの方、または既卒の方で職歴（アルバイトは除く）のない方"],
            ["採用コース", "グループ総合職・アニメ・ゲーム総合職・グループ専門職の3コース（複数コースへの応募は不可）"],
            ["初任給", "大卒・大学院了 年俸447万円＋業績賞与／短大・専門卒 年俸419万円＋業績賞与（いずれも月52.5時間分の時間外手当を含む）"],
            ["エントリー締切", "2027年1月13日（水）13時"],
            ["選考の流れ", "書類選考（1月20日発表）→筆記試験（1月23日〜・東京／福岡／大阪）→一次面接→二次面接→三次面接→最終面接（4月中旬）"],
          ]}
        />
        <p className="mb-10">
          2027年度の募集要項でも、応募資格は「2000年4月2日以降生まれ」と「職歴のない既卒者まで」の組み合わせでした。2年続けて同じ考え方のため、在職中の方が新卒採用で入る道は、現時点ではないと考えてよい状況です。
          なお、新卒採用の選考はすべて対面で行い、オンラインでの対応はしないと書かれています。
        </p>

        <h2>キャリア採用の公開求人17件の内訳</h2>
        <p>{CHECKED}にキャリア採用の職種一覧に載っていた17件を、1件ずつ開いて集計しました。</p>
        <Table
          head={["項目", "件数"]}
          rows={[
            ["公開求人の合計", "17件"],
            ["契約期間「最長3年」の有期雇用", "15件"],
            ["契約社員（1年更新・上限5年、正社員登用制度あり）", "1件"],
            ["契約社員（契約期間の記載なし）", "1件"],
            ["正社員の求人", "0件"],
            ["応募資格に「未経験者でも可」「経験者・未経験者問わず」などと明記", "9件"],
            ["応募資格に必要な経験年数を記載", "0件"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※ほかに1件が「初心者でも大歓迎」（新しい技術への関心について）と記載しています。未経験可の件数には含めていません。</p>
        <Table
          head={["会社", "件数"]}
          rows={[
            ["ソニー・ミュージックソリューションズ（Zepp運営・ファンクラブ運営・EC運営など）", "7件"],
            ["ソニー・ミュージックレーベルズ（A&Rアシスタント・ライブ制作・経理事務など）", "6件"],
            ["ソニー・ミュージックエンタテインメント（新人発掘・A&R/マネジメントアシスタントなど）", "3件"],
            ["アニプレックス（アニメの企画制作アシスタント）", "1件"],
          ]}
        />
        <p className="mb-4">
          給与は16件が「月給28万4,500円から（固定残業代を含む）」、経理事務の1件が「年俸385万〜750万円程度」でした。勤務地はZeppの2件（名古屋・大阪）を除き東京です。
          職種名に「アシスタント」と付く求人が多く、A&R（アーティストの制作担当）やライブ制作の補助から入る形が中心です。
        </p>
        <p className="mb-10">
          未経験から応募できる求人がある一方で、正社員登用制度の記載があるのは経理事務の1件だけでした。正社員として長く働くことを前提に転職する方は、契約期間の上限と、契約満了後の扱いを面接で確認しておくことをおすすめします。
        </p>

        <h2>第二新卒の方の選択肢</h2>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li><strong>有期の求人で業界経験を積む</strong>：未経験可の求人は9件ありました。締切の多くは2026年12月20日から2027年1月中旬で、入社時期を「2027年2月入社可能な方」とする求人もあります。</li>
          <li><strong>正社員の中途求人が出るのを待つ</strong>：求人は随時入れ替わります。公式の職種一覧を定期的に確認してください。</li>
          <li><strong>ほかの音楽・エンタメ企業と並行して探す</strong>：転職エージェントでは、非公開の求人を紹介される場合があります。</li>
        </ul>
        <p className="mb-10">
          なお、公式サイトでは新卒入社者の離職率を「3年目まで2.15%」「5年目まで2.87%」と紹介しています（会社の公表値で、集計期間の記載はありません）。新卒で入った社員の定着率が高い分、正社員の中途採用の枠は限られていると考えられます。
        </p>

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
