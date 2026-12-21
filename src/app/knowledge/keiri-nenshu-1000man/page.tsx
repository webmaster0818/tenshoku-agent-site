import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/keiri-nenshu-1000man/" },
  title: "経理で年収1000万円は可能？求人3,124件のうち下限1,000万円以上は212件・統計上は月60万円以上が約3%【2026年12月】",
  description:
    "経理で年収1000万円に届くかを、公開求人3,124件の集計と賃金構造基本統計調査で確認しました。提示年収の下限が1,000万円以上の求人は212件です。役職別の割合、年齢別・企業規模別の年収も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "経理で年収1000万円は可能？求人3,124件の年収の内訳と、統計から見た割合",
    description: "JACリクルートメントの経理・財務求人3,124件の年収を当サイトで集計し、公的統計と比べています。",
  },
};

const CHECKED = "2026年12月21日";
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

// JACリクルートメント「経理・財務」の公開求人 3,124件（2026-12-21に全件を確認）。想定年収の下限ごとの件数。10件は金額の表示なし
const BAND: [string, number][] = [
  ["400万円未満", 37],
  ["400万円台", 337],
  ["500万円台", 812],
  ["600万円台", 764],
  ["700万円台", 509],
  ["800万円台", 320],
  ["900万円台", 123],
  ["1,000万〜1,199万円", 158],
  ["1,200万〜1,499万円", 42],
  ["1,500万円以上", 12],
];
const SHOWN = BAND.reduce((a, b) => a + b[1], 0); // 3,114
// 求人名に含まれる語で分けた件数（重複あり）[区分, 件数, 下限1,000万円以上]
const ROLE: [string, number, number][] = [
  ["部長・CFO・責任者・ディレクターなど", 296, 68],
  ["マネージャー・課長", 506, 52],
  ["FP＆A・管理会計・経営管理", 352, 29],
  ["税務", 221, 16],
  ["財務・M&A・トレジャリー", 712, 44],
  ["連結・開示", 162, 7],
  ["スタッフ・メンバー・担当者", 237, 2],
];
// 令和7年 賃金構造基本統計調査（職種）第5表 会計事務従事者 [年齢, 企業規模計, 1,000人以上, 100〜999人, 10〜99人]（万円・所定内給与額×12＋年間賞与など）
const AGE: [string, number, number, number, number][] = [
  ["20〜24歳", 335.3, 351.7, 331.3, 313.0],
  ["25〜29歳", 397.3, 445.8, 391.6, 356.2],
  ["30〜34歳", 449.6, 514.7, 447.1, 399.2],
  ["35〜39歳", 498.0, 584.8, 487.0, 431.3],
  ["40〜44歳", 513.1, 594.9, 501.8, 470.7],
  ["45〜49歳", 541.8, 589.3, 559.9, 493.7],
  ["50〜54歳", 542.5, 620.2, 546.9, 494.2],
  ["55〜59歳", 574.7, 699.4, 528.0, 529.7],
  ["全年齢", 486.8, 547.1, 475.8, 456.2],
];

const faq: { q: string; a: string }[] = [
  {
    "q": "経理で年収1000万円の人はどれくらいいますか？",
    "a": "経理だけの年収1,000万円以上の割合を示す公的統計はありません。令和7年 賃金構造基本統計調査では、会計事務従事者のうち月の所定内給与が60万円以上の人は約3.1%、70万円以上は約1.5%です。平均的な賞与を加えて年収1,000万円に届くのは、この間の割合と当サイトでは推計しています。管理的職業従事者は別の区分のため、この割合には含まれません。"
  },
  {
    "q": "経理部長になれば年収1000万円に届きますか？",
    "a": "会社によります。JACリクルートメントの公開求人では、求人名に部長・CFO・責任者などを含む296件のうち、提示年収の下限が1,000万円以上だったのは68件（23.0%）でした。残りは、経験によって1,000万円に届く求人か、1,000万円未満の求人です。"
  },
  {
    "q": "公認会計士や税理士の資格は必要ですか？",
    "a": "必須ではありません。下限1,000万円以上の212件にも、資格名を求人名に含まない求人が多くあります。公認会計士，税理士の統計上の平均年収は約765.7万円（残業代を除く）で、会計事務従事者の約486.8万円より高くなっています。"
  },
  {
    "q": "経理のまま転職せずに年収を上げられますか？",
    "a": "役職に就く、専門分野の担当になる、グループの統括部門に移るなどの方法があります。会社の給与表に上限がある場合は、社内の昇進で届く金額を確認してから転職を検討すると判断しやすくなります。"
  },
  {
    "q": "経理の年収1000万円の手取りはいくらですか？",
    "a": "独身・40歳未満の場合、当サイトの試算では年間約727万円、月あたり約60.6万円です（令和8年の税制）。扶養家族や年齢、加入する健康保険によって変わります。"
  }
];

const related: [string, string][] = [
  [
    "年収1000万円を超える職業",
    "/knowledge/nenshu-1000man-shokugyo/"
  ],
  [
    "年収1000万円の手取り",
    "/knowledge/tedori-1000man/"
  ],
  [
    "簿記1級は転職に有利か",
    "/knowledge/boki1-tenshoku/"
  ],
  [
    "経理Jobsの特徴",
    "/review/keiri-jobs/"
  ],
  [
    "レックスアドバイザーズの評判",
    "/review/rex-advisors/"
  ],
  [
    "税理士の転職は何歳までか",
    "/knowledge/zeirishi-tenshoku-nansai/"
  ],
  [
    "京都の企業 年収ランキング",
    "/company/kyoto-salary/"
  ]
];

const sources: [string, string][] = [
  [
    "JACリクルートメント 求人検索「経理・財務」",
    "https://www.jac-recruitment.jp/search/accounting-finance/"
  ],
  [
    "e-Stat 令和7年 賃金構造基本統計調査（職種）第5表",
    "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421120"
  ],
  [
    "e-Stat 令和7年 賃金構造基本統計調査（職種）第19表",
    "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421135"
  ],
  [
    "e-Stat 令和7年 賃金構造基本統計調査（職種）第1表",
    "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116"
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
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "経理で年収1000万円は可能か" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            経理で年収1000万円は可能？求人3,124件の年収の内訳と、統計から見た割合
          </h1>
          <p className="text-text-secondary leading-relaxed mt-2">
            <strong>経理で年収1,000万円は可能ですが、一般の経理担当者のままで届く人はごく一部です。</strong>厚生労働省の統計では、会計事務の仕事で月の所定内給与が60万円以上の人は約3.1%、70万円以上は約1.5%でした。賞与を含めて年収1,000万円に届くのは、この間の割合とみられます（当サイトの推計）。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            一方、転職市場ではJACリクルートメントの経理・財務の公開求人3,124件のうち、提示年収の<strong>下限が1,000万円以上の求人は212件（6.8%）</strong>、上限が1,000万円以上の求人は1,506件（48.4%）あります。到達の近道は、部長・CFO候補などの管理職か、連結・税務・FP＆Aなどの専門性を持って、給与水準の高い会社に移ることです。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、JACリクルートメントの求人検索と、厚生労働省「令和7年 賃金構造基本統計調査」で確認した内容です。割合と年収の換算は当サイトの計算です。</p>
        </div>

        <h2>経理・財務の求人3,124件の提示年収</h2>
        <Table
          head={["想定年収の下限", "求人数", "割合"]}
          align="lrr"
          rows={BAND.map(([k, n]) => [k, `${n.toLocaleString("ja-JP")}件`, `${((n / SHOWN) * 100).toFixed(1)}%`])}
        />
        <p className="text-xs text-text-muted mb-4">※JACリクルートメントの求人検索「経理・財務」に表示された3,124件を当サイトで集計しました（{CHECKED}時点）。割合は、金額の表示がない10件を除く{SHOWN.toLocaleString("ja-JP")}件に対するものです。</p>
        <p className="mb-10">
          下限の中央値は600万円、上限の中央値は980万円でした。求人検索で「1,000万円以上」を選ぶと1,579件が表示されますが、これは上限が1,000万円に届く求人や上限の表示がない求人を含む件数です。
          「600万〜1,000万円」のような求人では、経験によって提示額が大きく変わります。<strong>年収1,000万円を条件にするなら、上限ではなく下限と、想定している役職を確認してください。</strong>
          なお、同社は管理職や専門職の求人に強い転職エージェントのため、経理の求人全体の平均より高めの分布です。
        </p>

        <h2>どの役職・分野なら1,000万円に届きやすいか</h2>
        <Table
          head={["求人名に含まれる語", "求人数", "下限1,000万円以上", "割合"]}
          align="lrrr"
          rows={ROLE.map(([k, n, h]) => [k, `${n}件`, `${h}件`, `${((h / n) * 100).toFixed(1)}%`])}
        />
        <p className="text-xs text-text-muted mb-4">※上の求人を、求人名に含まれる語で当サイトが分類しました。1件が複数の区分に入ることがあります。求人名に該当する語がない求人は含めていません。</p>
        <p className="mb-10">
          下限が1,000万円以上の割合は、部長・CFO・責任者クラスで23.0%、マネージャー・課長クラスで10.3%でした。スタッフ・メンバーの求人では237件中2件にとどまります。分野では、FP＆A・管理会計（8.2%）と税務（7.2%）が、連結・開示（4.3%）を上回りました。
        </p>

        <h2>統計で見る経理の年収：年齢別・企業規模別</h2>
        <Table
          head={["年齢", "企業規模計", "1,000人以上", "100〜999人", "10〜99人"]}
          align="lrrrr"
          rows={AGE.map((r) => [r[0], ...r.slice(1).map((v) => `約${(v as number).toFixed(1)}万円`)])}
        />
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省「令和7年 賃金構造基本統計調査」（職種）第5表の会計事務従事者・男女計。所定内給与額×12＋年間賞与その他特別給与額で当サイトが計算しました。残業代は含みません。
        </p>
        <p className="mb-10">
          最も高い「1,000人以上の企業の55〜59歳」でも平均は約699.4万円です。年齢を重ねるだけで1,000万円に届く水準ではありません。
          ただし、この表は会計事務に就く人の平均で、部長・課長などの「管理的職業従事者」は別の区分で集計されています。管理的職業従事者の平均は、全部門の合計で約956.3万円です。
        </p>

        <h2>月給60万円以上の経理は約3%</h2>
        <Table
          head={["月の所定内給与", "男性", "女性", "合計", "全体に占める割合"]}
          align="lrrrr"
          rows={[
            ["50万円以上", "26,970人", "9,050人", "36,020人", "7.7%"],
            ["60万円以上", "11,480人", "3,100人", "14,580人", "3.1%"],
            ["70万円以上", "5,390人", "1,600人", "6,990人", "1.5%"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※同調査（職種）第19表の会計事務従事者（男性165,110人・女性300,930人）から当サイトが集計しました。人数は推計値で、企業規模10人以上の一般労働者が対象です。</p>
        <p className="mb-10">
          会計事務従事者の年間賞与などは、平均で所定内給与の約3.2か月分です。この月数を当てはめると、年収1,000万円に必要な月給は約66万円になります。そのため、届いている人は1.5〜3.1%の間と推計しました。賞与が多い会社では、より低い月給でも届きます。
        </p>

        <h2>経理から年収1,000万円を目指す手順</h2>
        <ol className="mb-10">
          <li><strong>決算を一人で締められる段階まで進む：</strong>月次・年次決算の主担当を務めた経験は、専門分野や管理職に進む土台になります。</li>
          <li><strong>専門分野を1つ加える：</strong>連結・開示、税務、管理会計のいずれかを経験し、担当した範囲と規模を職務経歴書に数字で書きます。</li>
          <li><strong>人をまとめる経験をつくる：</strong>集計では、メンバー求人と管理職求人で下限1,000万円以上の割合に大きな差があります。</li>
          <li><strong>給与水準の高い会社を選ぶ：</strong>同じ役職でも会社によって年収は変わります。有価証券報告書の平均年間給与を比べると、候補を絞りやすくなります。</li>
        </ol>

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
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map(([t, u]) => (
            <li key={t}><a href={u} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{t}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
