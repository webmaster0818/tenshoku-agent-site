import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/consul-jigyo-kaisha-tenshoku/" },
  title: "コンサルから事業会社への転職｜転職先の業種・職種の割合、30代前半の年収差は約370万円、採用側の懸念【公的統計と調査で確認】",
  description:
    "コンサルから事業会社への転職を、転職支援会社の実績、有価証券報告書、公的統計で確認しました。転職先の業種は製造業（電機・機械・化学など）が26.3%で最多です。年齢別の年収差と、採用側が挙げる懸念、確認したい条件も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "コンサルから事業会社への転職｜転職先の割合・年収差・採用側の懸念",
    description: "転職先の業種と職種の割合、年齢別の年収の比較、採用側が懸念する点を公開データで整理しています。",
  },
};

const CHECKED = "2026年12月17日";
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

// 年収の目安 = きまって支給する現金給与額×12＋年間賞与（千円→万円・当サイト算出）
const man = (m: number, b: number) => (m * 12 + b) / 10;
const f1 = (v: number) => `${v.toLocaleString("ja-JP", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}万円`;
// 令和7年 賃金構造基本統計調査 職種第5表 [年齢, 専門職(月給,賞与), 企画事務員(月給,賞与), 管理的職業(月給,賞与)]
const AGE: [string, [number, number], [number, number], [number, number]][] = [
  ["25〜29歳", [516.3, 461.3], [357.5, 1010.1], [442.8, 1313.8]],
  ["30〜34歳", [702.8, 1710.8], [426.6, 1325.2], [529.6, 1531.2]],
  ["35〜39歳", [732.5, 2404.4], [461.4, 1560.1], [577.5, 1967.5]],
  ["40〜44歳", [775.1, 2179.1], [486.4, 1623.9], [593.3, 2405.8]],
  ["全年齢", [742.6, 2435.2], [464.5, 1794.1], [599.7, 2471.2]],
];

const faq = [
  {
    q: "コンサルから事業会社に転職すると年収は下がりますか？",
    a: "職種によります。令和7年 賃金構造基本統計調査から算出すると、30〜34歳では、経営コンサルタントを含む専門職の年収の目安が約1,014.4万円、企画事務員が約644.4万円、管理的職業が約788.6万円です。一般社員の企画職に移る場合は下がりやすい水準ですが、同じ人の転職前後を比べた数字ではありません。",
  },
  {
    q: "コンサル出身者はどの業種に転職していますか？",
    a: "JACリクルートメントが公開している自社の支援実績では、電機・機械・化学などの製造業が26.3%で最も多く、コンサルティング・シンクタンク・事務所が17.1%、IT・通信が13.8%と続きます。1社の実績のため、市場全体の割合ではありません。",
  },
  {
    q: "戦略コンサルの経験は事業会社で評価されますか？",
    a: "評価される一方で、実行面の経験を確認されやすい傾向があります。アクシスコンサルティングの調査では、戦略策定の経験を高く評価すると答えた採用側でも、52.1%が「現場統率力・実行力に欠けること」を採用をためらう要素に挙げています。",
  },
  {
    q: "コンサルから事業会社に移るなら、何歳ごろがよいですか？",
    a: "確認した公開データだけでは、最適な年齢は判断できません。統計上は、経営コンサルタントを含む専門職と企画事務員の年収の差は、25〜29歳で約136万円、30〜34歳で約370万円と、30代に入ると広がります。年収を重視する場合は、早い時期のほうが差は小さくなります。",
  },
];
const related: [string, string][] = [
  ["コンサル業界の転職エージェント", "/industry/consulting/"],
  ["アクシスコンサルティングの評判", "/review/axis-consulting/"],
  ["JACリクルートメントの評判", "/review/jac/"],
  ["戦略コンサルへの転職", "/knowledge/senryaku-consul-tenshoku/"],
  ["CFOへの転職", "/knowledge/cfo-tenshoku/"],
  ["ITコンサルはやめとけと言われる理由", "/knowledge/it-consul-yametoke/"],
];
const JAC = "https://www.jac-recruitment.jp/market/consulting/from-consultant/";
const AXC = "https://www.axc.ne.jp/insights/lp/report/download/consultant-market-value-career-strategy-2026.pdf";
const sources: [string, string][] = [
  ["JACリクルートメント「コンサルから転職したい方へ」", JAC],
  ["アクシスコンサルティング「コンサルタントの市場価値とキャリア最適化戦略」2026年版 調査レポート（PDF）", AXC],
  ["アクシスコンサルティング株式会社 第25期 有価証券報告書（2026年6月期）", "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100Z3ZU.pdf"],
  ["アクシスコンサルティング株式会社 有価証券報告書（2025年6月期）", "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100WQ81.pdf"],
  ["厚生労働省「令和7年 賃金構造基本統計調査」職種 第5表", "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421120&fileKind=4"],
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
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "コンサルから事業会社への転職" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            コンサルから事業会社への転職｜転職先の業種・職種の割合と年収差、採用側の懸念
          </h1>
          <p className="text-text-secondary leading-relaxed">
            コンサル出身者の転職先は<strong>製造業が最も多く</strong>、職種では事業企画や経営企画のほか、IT系のプロジェクトマネージャーも上位に入ります（JACリクルートメントの支援実績）。
            ただし、一般社員の企画職に移ると<strong>年収は下がりやすく</strong>、公的統計で30〜34歳を比べると約370万円の差があります。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            採用側は、戦略を立てた経験だけでなく、現場を動かして実行した経験を重視しています。応募の前に、実行まで担った案件と、入社後の役割・報酬の条件を整理しておくことが大切です。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、転職支援会社の公開資料、有価証券報告書、厚生労働省の統計で確認した内容です。</p>
        </div>

        <h2>コンサル出身者の転職先の業種と職種</h2>
        <Table
          head={["業種", "割合", "職種", "割合"]}
          rows={[
            ["製造業（電機・機械・化学など）", "26.3%", "ITコンサルタント", "9.2%"],
            ["コンサルティング・シンクタンク・事務所", "17.1%", "IT系プロジェクトマネージャー", "7.4%"],
            ["IT・通信", "13.8%", "事業企画・事業開発", "6.4%"],
            ["メディカル・バイオ", "9.2%", "戦略コンサルタント", "5.3%"],
            ["金融", "8.2%", "経営企画", "4.1%"],
            ["サービス", "6.4%", "経理（非上場）", "3.6%"],
            ["消費財", "4.6%", "経理（上場）", "3.3%"],
            ["Web", "4.1%", "人事制度", "3.1%"],
            ["商社", "3.8%", "社内SE", "3.1%"],
            ["流通", "2.8%", "営業推進・企画", "2.8%"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※JACリクルートメントが公開している、コンサルティング業界出身者の転職先のトップ10です。業種と職種は別々の集計で、同じ行どうしに対応関係はありません。集計の期間と人数は記載されていません。</p>
        <p className="mb-10">
          コンサルティング業界に残る人は17.1%で、8割ほどの人が別の業種に移っています。一方、職種は1割を超えるものがなく、経理・人事制度・社内SEなど幅広く分かれます。
          「コンサルから事業会社へ」といっても行き先は経営企画だけではなく、担当してきたテーマ（IT・人事・会計など）に近い部門も有力な選択肢です。
        </p>

        <h2>事業会社への入社は増えている</h2>
        <p>コンサルタントの転職支援を主力とするアクシスコンサルティングは、入社が決まった人数を転職先の種類別に開示しています。</p>
        <Table
          head={["入社決定人数", "2024年6月期", "2025年6月期", "2026年6月期"]}
          rows={[
            ["コンサルティングファーム", "552人", "419人", "507人"],
            ["事業会社", "166人", "161人", "220人"],
            ["合計", "718人", "580人", "727人"],
            ["事業会社の割合（当サイト計算）", "23.1%", "27.8%", "30.3%"],
          ]}
        />
        <p className="mb-10">
          事業会社への入社は2026年6月期に220人で、前の期から36.6%増えました。全体に占める割合も2年で23.1%から30.3%に上がっています。
          同社は、事業会社向けではコンサルタント経験者を中心に採用を支援していると説明していますが、この人数にはコンサル出身でない方も含まれる可能性があります。
        </p>

        <h2>年収の差を年齢別に比べる</h2>
        <Table
          head={["年齢", "経営コンサルタントを含む専門職", "企画事務員", "管理的職業", "専門職と企画事務員の差"]}
          rows={AGE.map((x) => {
            const [c, k, m] = [man(...x[1]), man(...x[2]), man(...x[3])];
            return [x[0], f1(c), f1(k), f1(m), f1(c - k)];
          })}
        />
        <p className="text-xs text-text-muted mb-4">
          ※令和7年 賃金構造基本統計調査 職種第5表から、「きまって支給する現金給与額×12＋年間賞与」で当サイトが算出しました。専門職は「その他の経営・金融・保険専門職業従事者」で、経営コンサルタントのほか社会保険労務士・中小企業診断士なども含みます。
        </p>
        <p className="mb-4">
          25〜29歳の差は約136万円ですが、30〜34歳では約370万円、35〜39歳では約410万円に広がります。一方、管理職として入社する場合の水準にあたる管理的職業との差は、30〜34歳で約226万円、40〜44歳で約196万円です。
          年収を大きく下げずに移りたい場合は、企画の担当者ではなく、課長・部長などの役職で入社できるかが分かれ目になります。
        </p>
        <p className="mb-10">
          この比較は、職種ごとの平均を並べたもので、同じ人が転職した前後の変化ではありません。企画事務員には、コンサルの経験がない方や中小企業で働く方も含まれます。
          JACリクルートメントが紹介する事例には、人事コンサルタント（20代後半・800万円）から大手メーカーの人事・労務企画（1,000万円）、戦略コンサルタント（40代後半・1,250万円）から大手自動車メーカーの経営・事業企画（1,500万円）のように、年収が上がった例もあります。
        </p>

        <h2>採用側がコンサル出身者の採用をためらう理由</h2>
        <p>アクシスコンサルティングの調査では、採用側に、評価する経験と採用をためらう要素の両方を聞いています。</p>
        <Table
          head={["採用をためらう要素", "戦略策定の経験を評価する採用側", "大規模PMOの経験を評価する採用側", "DX推進の経験を評価する採用側"]}
          rows={[
            ["現場統率力・実行力に欠けること", "52.1%", "49.0%", "57.5%"],
            ["意思決定の重さに慣れていないこと", "42.0%", "29.2%", "33.0%"],
            ["実行まで関わっていないなど実務経験の不足", "40.3%", "47.9%", "50.0%"],
            ["大企業への適応が難しいこと", "38.7%", "33.3%", "42.6%"],
            ["事業成長への当事者意識が低いこと", "36.1%", "41.7%", "36.2%"],
            ["報酬水準が高いこと", "30.3%", "22.9%", "41.5%"],
            ["損益責任を負う経験が少ないこと", "28.6%", "38.5%", "33.0%"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※2026年1月26日〜28日のインターネット調査（採用側の回答者は325人、複数回答）。表の列は、高いオファーにつながる経験としてそれぞれを選んだ採用側の回答です。転職支援会社による調査である点にご留意ください。</p>
        <p className="mb-10">
          どの経験を評価する採用側でも、最も多い懸念は「現場統率力・実行力」です。報酬水準の高さを挙げた人は2〜4割で、実行面への懸念のほうが多くなっています。
          また、現役コンサルタントの67.0%は、社内での評価が市場価値より高いと感じています。ファーム内の役職や年収がそのまま社外の評価になるとは限らないと、本人たちも見ていることが分かります。
        </p>

        <h2>応募の前に整理したい4つの点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10">
          <li><strong>実行まで担った案件</strong>：提言で終わった案件と、導入・運用まで関わった案件を分けます。後者は、動かした人数や変わった数字とあわせて説明できるようにしておきます。</li>
          <li><strong>入社後の権限</strong>：経営企画や事業開発は、会社によって役割が大きく異なります。決裁できる範囲、予算と部下の有無、報告先を面接で確認してください。</li>
          <li><strong>報酬の内訳</strong>：基本給・賞与・残業代・株式報酬を分けて、現在の年収と比べます。管理職として採用される場合は、残業代の扱いも確認が必要です。</li>
          <li><strong>転職の理由</strong>：「事業の当事者になりたい」だけでは他の候補者と差がつきません。その会社のどの課題に、どの経験を使えるのかまで具体的にしておきます。</li>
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
