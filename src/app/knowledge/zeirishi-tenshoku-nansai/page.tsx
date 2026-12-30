import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/zeirishi-tenshoku-nansai/" },
  title: "税理士の転職は何歳まで？雇われて働く人の53%が40歳以上・経験4年以下でも3割が40代以降【令和7年の統計】",
  description:
    "税理士の転職に年齢の上限があるかを、賃金構造基本統計調査・国税庁の税理士試験結果・法令で確認しました。雇われて働く税理士・会計士の53%は40歳以上です。年齢別の年収と科目合格者の注意点も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "税理士の転職は何歳まで？年齢別の人数・経験年数・試験合格率を公的データで確認",
    description: "税理士・会計士の年齢別の人数、経験年数、年収と、税理士試験の年齢別合格率を一次情報で整理しています。",
  },
};

const CHECKED = "2026年12月21日";
const EXAM_CHECKED = "2026年12月30日"; // 税理士試験の結果表だけ第76回に更新
const link = "text-teal font-bold hover:underline";

// align：列ごとの寄せ（l＝左・r＝右）
function Table({ head, rows, align }: { head: string[]; rows: ReactNode[][]; align: string }) {
  const c = (i: number) => (align[i] === "r" ? " text-right whitespace-nowrap" : " text-left");
  return (
    <div className="overflow-x-auto mb-4">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-navy text-white">
            {head.map((h, i) => (
              <th key={h} className={`p-3${c(i)}${i === 0 ? " rounded-tl-lg" : ""}${i === head.length - 1 ? " rounded-tr-lg" : ""}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, j) => (
            <tr key={j} className="border-b border-gray-100">
              {r.map((x, i) => (
                <td key={i} className={`p-3${c(i)}${i === 0 ? " font-bold text-navy" : ""}`}>{x}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 令和7年 賃金構造基本統計調査（職種）第5表・第10表「公認会計士，税理士」男女計・企業規模10人以上
// [年齢, 労働者数（十人）, うち経験0〜4年（十人）, 所定内給与額（千円）, 年間賞与など（千円）]
const AGE: [string, number, number, number, number][] = [
  ["20〜24歳", 144, 144, 326.5, 292.0],
  ["25〜29歳", 373, 296, 363.4, 880.6],
  ["30〜34歳", 300, 139, 429.3, 1050.3],
  ["35〜39歳", 427, 78, 478.1, 1479.0],
  ["40〜44歳", 367, 78, 582.3, 1535.7],
  ["45〜49歳", 326, 17, 639.5, 1840.4],
  ["50〜54歳", 325, 34, 572.9, 1922.2],
  ["55〜59歳", 201, 66, 966.5, 737.0],
  ["60〜64歳", 108, 64, 527.7, 312.7],
  ["65〜69歳", 45, 21, 449.3, 358.6],
  ["70歳以上", 49, 21, 554.2, 699.2],
];
const ALL = 2664; // 計（十人）
const nen = (m: number, b: number) => ((m * 12 + b) / 10).toFixed(1);
// 国税庁 令和8年度（第76回）税理士試験結果表（学歴別・年齢別）[年齢, 受験者, 5科目到達, 一部科目合格, 合格率, 前年度（第75回）の合格率]
const EXAM: [string, number, number, number, number, number][] = [
  ["20歳以下", 1715, 0, 579, 33.8, 35.4],
  ["21〜25歳", 6861, 64, 1473, 22.4, 29.4],
  ["26〜30歳", 6715, 79, 1219, 19.3, 25.5],
  ["31〜35歳", 5046, 91, 955, 20.7, 24.8],
  ["36〜40歳", 4466, 95, 671, 17.2, 21.4],
  ["41歳以上", 11741, 201, 908, 9.4, 11.5],
];

const faq: { q: string; a: string }[] = [
  {
    "q": "税理士の転職は40代でも遅くないですか？",
    "a": "遅いとは言い切れません。令和7年 賃金構造基本統計調査では、雇われて働く公認会計士・税理士のうち40代は26.0%を占めます。40代で経験が4年以下の人も950人と推計されています。ただし、応募先が求める業務の経験があるかどうかで、選択肢は大きく変わります。"
  },
  {
    "q": "50代・60代の税理士でも転職できますか？",
    "a": "統計では、50代が19.7%、60歳以上が7.6%働いています。60歳以上は、ほとんどが従業員10〜99人の企業・事務所に勤めています。定年や再雇用の条件、非常勤の募集かどうかを確認してください。"
  },
  {
    "q": "科目合格だけでも転職できますか？",
    "a": "科目合格者を対象にした求人があります。MS-Japanでは2026年12月21日時点で「税理士科目合格」の求人が1,744件表示されました。何科目から応募できるかは求人によって異なります。"
  },
  {
    "q": "未経験で税理士事務所に入れるのは何歳までですか？",
    "a": "法律上の年齢制限はありませんが、未経験者の採用年齢を示す公的な統計は確認できませんでした。長期勤続によるキャリア形成を理由に、若年者に限って募集する求人は認められているため、応募できる求人は年齢が上がるほど少なくなる可能性があります。"
  },
  {
    "q": "税理士として登録するのに年齢の上限はありますか？",
    "a": "税理士法に年齢の上限はありません。第4条では、税理士になれない人として未成年者などが挙げられています。"
  }
];

const related: [string, string][] = [
  [
    "税理士の科目合格と転職（求人98件の応募資格）",
    "/knowledge/zeirishi-kamoku-goukaku-tenshoku/"
  ],
  [
    "経理で年収1000万円は可能か",
    "/knowledge/keiri-nenshu-1000man/"
  ],
  [
    "簿記1級は転職に有利か",
    "/knowledge/boki1-tenshoku/"
  ],
  [
    "ゼイキャリの特徴",
    "/review/zeicari/"
  ],
  [
    "レックスアドバイザーズの評判",
    "/review/rex-advisors/"
  ],
  [
    "デロイト トーマツ税理士法人の年収",
    "/knowledge/deloitte-tax-nenshu/"
  ],
  [
    "公認会計士の転職",
    "/knowledge/kouninkaikeishi-tenshoku/"
  ]
];

const sources: [string, string][] = [
  [
    "e-Stat 令和7年 賃金構造基本統計調査（職種）第5表",
    "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421120"
  ],
  [
    "e-Stat 令和7年 賃金構造基本統計調査（職種）第10表",
    "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421125"
  ],
  [
    "国税庁 令和8年度（第76回）税理士試験結果表",
    "https://www.nta.go.jp/taxes/zeirishi/zeirishishiken/pdf/0026012-134.pdf"
  ],
  [
    "国税庁 令和7年度（第75回）税理士試験結果表",
    "https://www.nta.go.jp/taxes/zeirishi/zeirishishiken/shikenkekka/75/pdf/0025011-071-15.pdf"
  ],
  [
    "e-Gov法令検索 労働施策総合推進法 第9条",
    "https://laws.e-gov.go.jp/law/341AC0000000132"
  ],
  [
    "e-Gov法令検索 同法施行規則 第1条の3",
    "https://laws.e-gov.go.jp/law/341M50002000023"
  ],
  [
    "e-Gov法令検索 税理士法 第3条・第4条",
    "https://laws.e-gov.go.jp/law/326AC1000000237"
  ],
  [
    "MS-Japan 税理士の求人",
    "https://www.jmsc.co.jp/career/job_list/TC5/"
  ],
  [
    "MS-Japan 税理士科目合格の求人",
    "https://www.jmsc.co.jp/career/job_list/TC6/"
  ],
  [
    "JACリクルートメント 求人検索「経理・財務」",
    "https://www.jac-recruitment.jp/search/accounting-finance/"
  ]
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "税理士の転職は何歳までか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            税理士の転職は何歳まで？年齢別の人数・経験年数・試験合格率を公的データで確認
          </h1>
          <p className="text-text-secondary leading-relaxed mt-2">
            <strong>税理士の転職に、一律の年齢制限はありません。</strong>募集や採用で年齢を理由に応募を断ることは、法律で原則として禁止されています。統計でも、企業や事務所に雇われて働く公認会計士・税理士の<strong>53.3%が40歳以上</strong>で、60歳以上の人も7.6%います。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            ただし、年齢が上がるほど、即戦力になる経験を求められやすくなります。資格を取ってから間もない方は、40代でも応募先を会計事務所中心に広げること、50代以降は相続・法人税務や顧客対応など、任せられる業務を具体的に示すことが大切です。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、厚生労働省「令和7年 賃金構造基本統計調査」、国税庁「税理士試験結果」、e-Gov法令検索などで確認した内容です（税理士試験の結果は{EXAM_CHECKED}に令和8年度の値へ更新）。割合と年収の換算は当サイトの計算です。</p>
        </div>

        <h2>何歳の税理士・会計士が雇われて働いているか</h2>
        <Table
          head={["年齢", "人数", "割合", "うち経験0〜4年", "年収の目安"]}
          align="lrrrr"
          rows={AGE.map(([k, n, e, m, b]) => [k, `${(n * 10).toLocaleString("ja-JP")}人`, `${((n / ALL) * 100).toFixed(1)}%`, `${(e * 10).toLocaleString("ja-JP")}人`, `約${nen(m, b)}万円`])}
        />
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省「令和7年 賃金構造基本統計調査」（職種）第5表・第10表の「公認会計士，税理士」（一般労働者・企業規模10人以上・男女計・合計26,640人）。税理士だけの値は公表されていません。人数は推計値です。年収の目安は、所定内給与額×12＋年間賞与などで当サイトが計算し、残業代は含みません。
          人数が少ない年齢層は値が大きく振れるため、55〜59歳の金額などは参考程度にご覧ください。独立開業した税理士は含まれません。
        </p>
        <p className="mb-10">
          最も人数が多いのは35〜39歳ですが、40歳以上の合計は14,210人で、全体の53.3%を占めます。
          この職種での経験が4年以下の人は9,560人いて、そのうち3,010人（31.5%）が40歳以上です。<strong>40代・50代で税理士や会計士の仕事に就いた人も一定数いる</strong>ことが分かります。ただし、経験年数はこの職種に就いてからの年数のため、経理など関連する仕事の経験者も含まれている可能性があり、未経験から転職した人の割合を示すものではありません。
        </p>

        <h2>求人で年齢を制限してよいのか</h2>
        <p className="mb-4">
          労働施策総合推進法の第9条は、事業主に対し、募集と採用で年齢にかかわりなく均等な機会を与えることを義務づけています。例外は施行規則の第1条の3に定められており、税理士の求人に関係しやすいのは次の2つです。
        </p>
        <Table
          head={["例外の種類", "求人での書かれ方の例"]}
          align="ll"
          rows={[
            ["定年を下回る年齢を条件とする場合（無期雇用に限る）", "「64歳以下（定年65歳のため）」"],
            ["長く勤めて能力を伸ばすため、若年者などを無期雇用で募集する場合（職業経験を条件にしないとき）", "「35歳以下（長期勤続によるキャリア形成のため）」"],
          ]}
        />
        <p className="mb-10">
          税理士の資格や実務経験を条件にしながら「35歳以下」とする募集は、2つめの例外には当てはまりません。年齢の上限が書かれている場合は、理由と定年後の再雇用の有無を確認してください。求人に年齢が書かれていなくても、選考で経験の内容が重視される点は変わりません。
        </p>

        <h2>試験に合格する年齢も高め：5科目到達者の約38%が41歳以上</h2>
        <Table
          head={["年齢", "受験者", "5科目到達", "一部科目合格", "合格率", "前年度"]}
          align="lrrrrr"
          rows={EXAM.map(([k, n, f, p, r, q]) => [k, `${n.toLocaleString("ja-JP")}人`, `${f}人`, `${p.toLocaleString("ja-JP")}人`, `${r.toFixed(1)}%`, `${q.toFixed(1)}%`])}
        />
        <p className="text-xs text-text-muted mb-4">※国税庁「令和8年度（第76回）税理士試験結果表（学歴別・年齢別）」、前年度は「令和7年度（第75回）税理士試験結果表」（{EXAM_CHECKED}確認）。合格率は、5科目到達者と一部科目合格者の合計を受験者数で割った値です。</p>
        <p className="mb-10">
          令和8年度に5科目に到達した530人のうち、41歳以上は201人（37.9%）で、年齢層の中で最も多くなっています。前年度の180人（527人の34.2%）から増えました。受験者全体でも32.1%が41歳以上です。
          40代で資格がそろうことは珍しくなく、合格した年齢だけで不利と考える必要はありません。一方で、全体の合格率は21.6%から17.3%に下がり、41歳以上も11.5%から9.4%に下がっています。
        </p>

        <h2>年代別に見た転職の進め方</h2>
        <ul className="mb-10">
          <li><strong>20代・30代前半：</strong>科目合格者を対象にした求人を含めて、実務経験を積める会計事務所や税理士法人を比べます。税理士の登録には、試験合格のほかに通算2年以上の実務経験が必要です。</li>
          <li><strong>30代後半・40代：</strong>法人の決算・申告、相続、国際税務など、主担当として任された業務を件数や規模で示します。大きな法人だけでなく、中小の事務所や事業会社の税務部門も候補に入ります。</li>
          <li><strong>50代：</strong>管理職としての経験や、引き継げる顧客対応の力を示します。定年の年齢と再雇用の条件は、応募前に確かめます。</li>
          <li><strong>60代以降：</strong>同調査では60歳以上の約99%が10〜99人の企業・事務所で働いています。非常勤や業務委託、独立開業も含めて比べるとよいでしょう。</li>
        </ul>

        <h2>税理士の求人はどれくらいあるか</h2>
        <p className="mb-10">
          {CHECKED}に確認した公開求人の件数は、管理部門と士業に特化したMS-Japanの「税理士」で1,998件、「税理士科目合格」で1,744件、JACリクルートメントの経理・財務のうち「税理士」で262件です。複数の求人サイトで同じ求人が載ることがあるため、件数の合計は意味を持ちません。
          税理士試験の結果を待たずに動く場合は、科目合格者を対象にした求人も確認してください。
        </p>

        <h2>よくある質問</h2>
        <div className="mb-10">
          {faq.map((f) => (
            <details key={f.q} className="faq-item">
              <summary>{f.q}</summary>
              <div className="faq-answer">{f.a}</div>
            </details>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          {related.map(([t, u]) => (
            <li key={u}><Link href={u} className={link}>{t}</Link></li>
          ))}
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">税理士試験の結果表は{EXAM_CHECKED}、そのほかは{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map(([t, u]) => (
            <li key={t}><a href={u} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{t}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
