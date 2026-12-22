import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/amazon-dai2-shinsotsu/" },
  title: "Amazonに第二新卒で入れる？日本の公開求人722件を集計、「第二新卒」と明記した求人は15件（物流拠点のプロセスアシスタント）【2026年12月】",
  description:
    "Amazon（アマゾンジャパン・AWSなど）に第二新卒で入れるかを、Amazon公式の求人サイトに掲載された日本の求人722件で確認しました。「第二新卒」と明記した求人は15件、応募資格の経験年数が1年以下の求人は105件です。2028卒の新卒採用の条件もまとめています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "Amazonに第二新卒で入れる？日本の公開求人722件の応募資格を集計",
    description: "Amazonの日本の公開求人722件を、応募資格の経験年数と「第二新卒」の記載で集計しています。",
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
    q: "Amazonに第二新卒専用の採用枠はありますか？",
    a: "第二新卒専用の採用プログラムは、公式の新卒採用ページでは確認できませんでした。中途の求人の中に「第二新卒の方でも」と明記したものがあり、2026年12月18日時点では物流拠点のプロセスアシスタントの15件が該当しました。",
  },
  {
    q: "社会人1〜2年目でもAmazonの新卒採用に応募できますか？",
    a: "2028卒向けのエリアマネージャー職（オペレーション総合職）の求人では、採用対象を「学生」とし、あわせて「入社時に大学もしくは大学院の卒業2年以内であること」と書いています。卒業後に働いている方が対象になるかは求人票だけでは判断できないため、応募前に採用担当へ確認してください。",
  },
  {
    q: "Amazonの選考に落ちたら、すぐ再応募できますか？",
    a: "2028卒向けの求人には、面接で不合格になった場合、面接日から6か月間は職種を問わず選考に参加できない（クールダウンピリオド）と書かれています。また、正社員採用・インターンシップを含め、同時に2つ以上の選考には進めません。",
  },
  {
    q: "プロセスアシスタントは夜勤がありますか？",
    a: "あります。求人票では、1か月単位の変形労働時間制のシフト勤務で、原則として日勤・夜勤を含む2〜3シフトを会社が決めると説明しています。年間休日は120日です。",
  },
];

const related: [string, string][] = [
  ["Amazonの転職・面接の流れ", "/company/amazon/"],
  ["Googleに転職するには", "/company/google/"],
  ["セールスフォースに第二新卒で入れるか", "/knowledge/salesforce-dai2-shinsotsu/"],
  ["第二新卒で大手企業に転職できるか", "/knowledge/dai2-shinsotsu-ote/"],
  ["楽天に第二新卒で入れるか", "/knowledge/rakuten-dai2-shinsotsu/"],
  ["ソニーミュージックに第二新卒で入れるか", "/knowledge/sonymusic-dai2-shinsotsu/"],
  ["社会人2年目の転職", "/knowledge/shakaijin-2nenme-tenshoku/"],
  ["第二新卒におすすめの転職エージェント", "/type/second-new-grad/"],
];

const sources: [string, string][] = [
  ["Amazon.jobs 求人検索（日本・2026年12月18日に722件を取得）", "https://www.amazon.jobs/en/search?normalized_country_code%5B%5D=JPN"],
  ["Amazon Japan 新卒採用", "https://www.amazon.jobs/content/jp/career-programs/university"],
  ["【2028卒｜正社員】エリアマネージャー職, Amazon Japan Operations", "https://www.amazon.jobs/en/jobs/10625269/2028-amazon-japan-operations"],
  ["【2028年専門学校卒｜正社員】DCO/ データセンターエンジニア", "https://www.amazon.jobs/en/jobs/10616275/2028-dco"],
  ["プロセスアシスタント（求人の一例・埼玉県上尾市）", "https://www.amazon.jobs/en/jobs/10596226/"],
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
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "Amazonに第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            Amazonに第二新卒で入れる？日本の公開求人722件のうち「第二新卒」と明記した求人は15件
          </h1>
          <p className="text-text-secondary leading-relaxed">
            <strong>Amazonには第二新卒専用の採用枠はありませんが、第二新卒の方を歓迎すると明記した中途の求人はあります。</strong>{CHECKED}時点では、物流拠点（フルフィルメントセンター）の<strong>プロセスアシスタント15件</strong>が該当しました。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            日本の公開求人722件のうち、応募資格に書かれた経験年数が1年以下の求人は105件、経験年数の記載がない求人は216件でした。一方で、企画・営業職などは2年以上の経験を求める求人が中心です。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、Amazon公式の求人サイト（amazon.jobs）に掲載されていた日本の求人722件を当サイトで集計した結果です。求人は日々入れ替わります。</p>
        </div>

        <h2>日本の公開求人722件の応募資格</h2>
        <p>各求人の「応募資格（Basic Qualifications）」に書かれた経験年数のうち、最も短いものを数えました。</p>
        <Table
          head={["応募資格の経験年数", "件数", "割合"]}
          rows={[
            ["記載なし", "216件", "29.9%"],
            ["1年", "105件", "14.5%"],
            ["2〜3年", "199件", "27.6%"],
            ["4〜5年", "150件", "20.8%"],
            ["6年以上", "52件", "7.2%"],
            ["合計", "722件", "100%"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※「3+ years of …」「〜の経験3年以上」などの表記から当サイトが読み取った値です。「記載なし」には、年数を書かずに実務経験を求める求人も含みます。</p>
        <Table
          right={false}
          head={["経験年数", "多い職種（求人のカテゴリ）"]}
          rows={[
            ["記載なし（216件）", "物流拠点の運営（81件）、IT・サポートエンジニア（26件）、設備・保全（16件）"],
            ["1年（105件）", "設備・保全（42件）、IT・サポートエンジニア（27件）、物流拠点の運営（14件）"],
            ["2〜3年（199件）", "物流拠点の運営（62件）、プロジェクト管理（33件）、サプライチェーン（15件）"],
            ["4〜5年（150件）", "プロジェクト管理（48件）、営業・広告（24件）、設備・保全（15件）"],
          ]}
        />
        <p className="mb-10">
          社会人経験が1〜2年の方が応募しやすいのは、物流拠点の運営、データセンターやIT機器のサポート、設備の保全などの現場に近い職種です。本社の企画職や営業職は、2年以上、多くは4年以上の経験を求めています。
          会社別の内訳は、アマゾンジャパン合同会社583件、Amazon Data Services Japan 74件、アマゾン ウェブ サービス ジャパン62件などです。
        </p>

        <h2>「第二新卒」と明記していたプロセスアシスタント</h2>
        <p>
          プロセスアシスタントは、物流拠点で安全・品質・作業効率の改善や日々のオペレーションを担い、将来のリーダーを目指す職種です。{CHECKED}時点で36件が公開されており、そのうち15件が歓迎する経験の欄に「経験が少ない方、第二新卒の方でも」と書いていました。
        </p>
        <Table
          right={false}
          head={["項目", "求人票の記載（第二新卒と明記した15件）"]}
          rows={[
            ["必須の条件", "パソコンの初級スキル（エクセルで四則演算ができる程度）、ビジネスレベルの日本語力"],
            ["歓迎する経験", "社会人経験（年数・職種・業種は問わない）。経験が少ない方・第二新卒の方は、チームでリーダーシップを発揮しプロジェクトを完遂した経験"],
            ["勤務形態", "1か月単位の変形労働時間制のシフト勤務。日勤・夜勤を含む2〜3シフト"],
            ["休日", "年間120日（月平均10日）"],
            ["勤務地", "埼玉県12件（上尾市3・坂戸市3・川口市2・狭山市2・市の記載なし2）、東京都青梅市2件、京都府1件"],
          ]}
        />
        <p className="mb-10">
          残りの21件は、お客様への対応・リーダー経験・業務改善のいずれかの実務経験を必須にしており、第二新卒の記載はありませんでした。同じ職種名でも拠点ごとに条件が違うため、応募前に求人票の応募資格をご確認ください。
        </p>

        <h2>新卒採用の条件（2028卒）</h2>
        <Table
          right={false}
          head={["求人", "応募の条件（求人票の記載）"]}
          rows={[
            ["エリアマネージャー職（オペレーション総合職）", "採用対象：学生／学士以上・全学部／2028年4月または10月に入社できる方／入社時に大学・大学院の卒業2年以内であること"],
            ["データセンターエンジニア（専門学校卒）", "2028年3月に卒業し、2028年4月に入社できる方"],
            ["サプライチェーンマネージャーのインターン", "2028年に卒業予定の学士・修士課程の在学生"],
          ]}
        />
        <p className="mb-4">
          エリアマネージャー職は、新卒入社後に物流拠点で数名〜数十名のチームを率いる職種です。選考はオンラインアセスメント（1月24日）の後に面接が3回あると書かれています。
          採用対象は「学生」とされている一方、「卒業2年以内」という条件も併記されているため、既卒の方は応募前に採用担当へ確認することをおすすめします。
        </p>
        <p className="mb-10">
          選考のルールとして、面接で不合格になると<strong>面接日から6か月間は職種を問わず再応募できません</strong>。正社員採用とインターンシップを含め、同時に進める選考は1つだけです。第二新卒で応募する場合も、どの求人に応募するかを先に絞り込んでおく必要があります。
          面接の進め方は<Link href="/company/amazon/" className={link}>Amazonの転職・面接の流れ</Link>にまとめています。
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
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。求人の件数は、同日に Amazon.jobs の日本の求人を取得して集計した値です。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map(([t, u]) => (
            <li key={u}><a href={u} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{t}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
