import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/midworks/" },
  title: "Midworks（ミッドワークス）はどんなフリーランスエージェント？新着案件200件の単価と報酬保障・福利厚生の条件を公式で確認【2026年12月】",
  description:
    "ITフリーランス向けエージェントのMidworksを公式情報で確認しました。当サイトで新着案件200件の単価を集計したところ、単価の上限の中央値は月70万円、Java案件が150件でした。報酬の60%保障（審査あり）、月額3万円の有料パッケージプラン、支払いサイトなどの条件もまとめています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "Midworksはどんなフリーランスエージェント？新着案件200件の単価と保障の条件を確認",
    description: "Midworksの新着案件200件の単価・勤務地・スキルの集計と、報酬保障・福利厚生パッケージの条件をまとめています。",
  },
};

const CHECKED = "2026年12月19日";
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
    q: "Midworksの口コミの評価はどうですか？",
    a: "当サイトでは、出典を確認できない口コミの集計は掲載していません。公式サイトには利用者のインタビューが掲載されていますが、運営会社が選んで載せたものです。このページでは、公式サイトに公開されている案件と利用条件を当サイトで集計・確認した結果をまとめています。",
  },
  {
    q: "Midworksの福利厚生は無料ですか？",
    a: "一部は有料です。交通費（月3万円まで）・書籍や勉強会費用（月1万円まで）・会計ソフトの利用料・生命保険料の半額負担などをまとめた「パッケージプラン」は有料のオプションで、利用する場合は月額30,000円を負担します（月額単価から控除）。報酬保障サービスは審査があり、労災保険の特別加入はITフリーランス支援機構を通じて申し込む形です。",
  },
  {
    q: "案件が途切れたときの報酬保障はどのような内容ですか？",
    a: "公式サイトでは、仕事が途切れた際に契約単価の60%を保障すると説明しています。申し込み後に担当コンサルタントとの面談があり、その内容などをもとにMidworksが審査するため、誰でも利用できるわけではありません。",
  },
  {
    q: "報酬はいつ支払われますか？",
    a: "公式のよくある質問では、20日サイトが一般的な支払いサイトと説明しています（案件によって異なる場合あり）。月末締めの場合、翌月20日に支払われる計算です。",
  },
];

const related: [string, string][] = [
  ["ITフリーランスエージェントの比較", "/knowledge/freelance-agent/"],
  ["レバテックフリーランスの評判", "/review/levtech-freelance/"],
  ["PE-BANKの評判（手数料と公開案件の内訳）", "/review/pe-bank/"],
  ["フリーランスから正社員へ", "/type/freelance/"],
  ["TechStars Agent（同グループの正社員向け転職支援）", "/review/techstars-agent/"],
  ["転職サービス解説一覧", "/review/"],
];

const sources: [string, string][] = [
  ["Midworks 案件一覧（新着順）", "https://mid-works.com/projects"],
  ["Midworksとは？（特徴・よくある質問）", "https://mid-works.com/about"],
  ["Midworks 福利厚生（Midworksトータルケア）", "https://mid-works.com/welfare"],
  ["Midworks トップページ", "https://mid-works.com/"],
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
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "Midworks" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            Midworks（ミッドワークス）はどんなフリーランスエージェント？新着案件200件の単価と保障の条件を確認
          </h1>
          <p className="text-text-secondary leading-relaxed">
            <strong>Midworksは、株式会社Branding Engineerが運営するITフリーランスエンジニア向けの案件紹介サービスです。</strong>{CHECKED}に新着順の案件200件を当サイトで集計したところ、単価の上限の中央値は月70万円、下限の中央値は月60万円でした。200件のうち150件がJava案件で、勤務地は東京都・大阪府・愛知県で171件を占めています。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            案件が途切れた際に契約単価の60%を保障するサービス（審査あり）や、交通費・書籍代などを支給するパッケージプラン（月額30,000円の有料オプション）が特徴です。保障や福利厚生を重視する方に向いていますが、利用条件は事前に確認する必要があります。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、Midworksの公式サイトで確認した内容です。口コミサイトの評価は集計していません。</p>
        </div>

        <h2>新着案件200件の単価</h2>
        <Table
          head={["月額単価", "単価の上限で数えた件数", "単価の下限で数えた件数"]}
          rows={[
            ["60万円未満", "6件", "71件"],
            ["60万〜79万円", "128件", "110件"],
            ["80万〜99万円", "42件", "13件"],
            ["100万円以上", "24件", "6件"],
            ["中央値", "70万円", "60万円"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※{CHECKED}、Midworksの案件一覧（新着順）の1〜8ページに表示された200件を当サイトで集計しました。「65万〜75万円」のように幅がある案件は上限・下限をそれぞれ数え、金額が1つの案件は上限・下限とも同じ額としています。新着順の200件のため、Midworksの案件全体の分布とは異なる場合があります。</p>
        <p className="mb-4">
          公式の案件一覧ページでは、Midworksの案件の平均単価を83万円と案内しています。当サイトが集計した新着200件は、単価の上限で見ても80万円以上が66件（33%）で、公式の平均より低い案件が中心でした。新着案件にJavaの開発案件が多く含まれていたことが影響していると考えられます。
        </p>
        <Table
          head={["区分", "件数（200件中）"]}
          rows={[
            ["Java", "150件"],
            ["AWS", "24件"],
            ["JavaScript", "12件"],
            ["その他（C言語・Salesforce・Linuxなど）", "14件"],
            ["勤務地：東京都", "86件"],
            ["勤務地：大阪府", "59件"],
            ["勤務地：愛知県", "26件"],
            ["勤務地：その他・記載なし", "29件"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※スキルは案件名の先頭に【】で示されたもの、勤務地は案件一覧に表示された所在地で数えています。</p>
        <p className="mb-10">
          なお、{CHECKED}時点で案件一覧の「該当検索数」は32,774件と表示されていた一方、同じページのよくある質問では「Webサイト上でご覧いただけるMidworksの案件は11,128件」と書かれており、件数の表示が一致していませんでした。トップページでは「公開案件数25,000件以上（2026年3月時点）」と案内しています。
        </p>

        <h2>報酬保障と福利厚生の条件</h2>
        <Table
          right={false}
          head={["サービス", "公式サイトの説明", "条件"]}
          rows={[
            ["報酬保障サービス", "仕事が途切れた際に契約単価の60%を保障", "申し込み後の面談をもとにした審査あり"],
            ["パッケージプラン", "交通費（月3万円まで）・書籍や勉強会費用（月1万円まで）・freeeまたは弥生会計の利用料・フリーランス協会の年会費・リロクラブ・提携代理店の生命保険料の半額（保険料は月7万円まで）", "有料オプション。月額30,000円を月額単価から控除"],
            ["労災保険", "ITフリーランス支援機構を通じた特別加入", "加入の申し込みが必要"],
            ["ハラスメント対策", "相談窓口（Midworks相談室）の設置、クライアントへの注意喚起など", "—"],
            ["正社員への転職相談", "グループの転職支援サービス（TechStars Agent）を案内", "—"],
          ]}
        />
        <p className="mb-10">
          パッケージプランは月額30,000円を負担するため、交通費や書籍代の支給額が負担額を下回る場合は割高になります。たとえば交通費が月1万円、書籍代が月5,000円の場合、支給は月15,000円で負担額の半分です。生命保険の半額負担を使うかどうかも含めて、自分の利用額で比べてから申し込むことをおすすめします。
          ほかのフリーランスエージェントの支払いサイトや手数料は、<Link href="/knowledge/freelance-agent/" className={link}>ITフリーランスエージェントの比較</Link>で確認できます。
        </p>

        <h2>利用する前に確認したいこと</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10">
          <li><strong>支払いサイト</strong>：20日サイトが一般的（案件によって異なる場合あり）。</li>
          <li><strong>週3〜4日の案件</strong>：公式のよくある質問では参画が可能と回答していますが、人気があるため面談での相談を勧めています。</li>
          <li><strong>非公開案件</strong>：公式サイトでは非公開の案件が全体の80%と説明しています。公開案件だけで判断せず、面談で紹介される案件も比べる必要があります。</li>
          <li><strong>公式の数値の時点</strong>：トップページの「平均年収840万円以上」「エンド/SIer直案件が約70%」などは、2021〜2022年の期間の自社調べと注記されています。最新の値ではない点に注意してください。</li>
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
