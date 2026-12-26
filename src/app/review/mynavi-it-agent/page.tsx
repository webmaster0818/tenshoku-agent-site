import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/mynavi-it-agent/" },
  title: "マイナビIT AGENTの評判は？SE求人34,855件（非公開8,691件）を職種・条件・言語別に集計【2026年12月】",
  description:
    "マイナビIT AGENT（マイナビ転職ITエージェント）の評判を確かめるために、公式サイトのSE・システムエンジニア求人を職種別・条件別・言語別に集計しました。非公開求人の割合、第二新卒歓迎・業界未経験歓迎の件数、入社決定率84.6%・定着率99.2%の条件、マイナビ転職エージェントとの違いを解説します。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "マイナビIT AGENTの評判は？SE求人34,855件を職種・条件・言語別に集計",
    description: "公式サイトの求人件数を集計し、公表されている実績の条件とマイナビ転職エージェントとの違いを確認しています。",
  },
};

const CHECKED = "2026年12月26日";
const SE = 34855;
const link = "text-teal font-bold hover:underline";

function Table({ head, rows, align }: { head: string[]; rows: ReactNode[][]; align: string }) {
  const c = (i: number) => (align[i] === "r" ? " text-right whitespace-nowrap" : " text-left");
  return (
    <div className="overflow-x-auto mb-4">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-navy text-white">
            {head.map((h, i) => (
              <th key={h} className={`p-3${c(i)}${i === 0 ? " rounded-tl-lg min-w-[9rem]" : ""}${i === head.length - 1 ? " rounded-tr-lg" : ""}`}>{h}</th>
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

// マイナビ転職エージェント 求人検索の表示：[職種, 公開求人数, 非公開求人数]（2026年12月26日）
const JOBS: [string, number, number][] = [
  ["SE・システムエンジニア（全体）", 34855, 8691],
  ["アプリケーションエンジニア", 17344, 4035],
  ["プログラマー", 14023, 2769],
  ["プロジェクトマネージャー・プロジェクトリーダー", 13289, 3222],
  ["インフラエンジニア", 8348, 1954],
  ["ITコンサルタント", 4910, 1656],
  ["社内SE（社内情報システム）", 4572, 1502],
  ["システム運用／保守／サポート", 4314, 783],
  ["サーバーエンジニア", 4274, 672],
  ["ネットワークエンジニア", 3890, 724],
  ["クラウドエンジニア", 3201, 658],
  ["機械学習／AI／データ基盤エンジニア", 1772, 421],
  ["セキュリティエンジニア", 1644, 464],
  ["製品開発（上流）／研究開発", 1547, 364],
  ["データサイエンティスト・アナリスト", 968, 250],
  ["品質管理／QA／QC", 831, 210],
  ["社内SE（ヘルプデスク・キッティング）", 824, 124],
];
// SE・システムエンジニアの求人を条件で絞り込んだ公開求人数
const COND: [string, number][] = [
  ["年間休日120日以上", 33826],
  ["年収400万円以上", 34419],
  ["年収500万円以上", 32824],
  ["年収600万円以上", 29973],
  ["フレックス出勤／時差出勤（制度あり）", 13621],
  ["大手系列企業", 12078],
  ["第二新卒歓迎", 7419],
  ["業界未経験歓迎", 6574],
  ["残業月10時間以下", 3682],
  ["外資系企業", 999],
];
// 言語・フレームワークを指定した公開求人数（職種は限定しない）
const LANG: [string, number][] = [
  ["Java", 8200],
  ["Python", 7428],
  ["C#", 5031],
  ["PHP", 3560],
  ["React", 2641],
  ["Ruby", 1583],
  ["Vue.js", 1343],
  ["Node.js", 991],
  ["COBOL", 841],
  ["Go言語", 125],
];

const n = (x: number) => x.toLocaleString("ja-JP");

const faq = [
  { q: "マイナビIT AGENTの評判はどうですか？", a: "当サイトでは、出典を確認できない口コミや評価点は掲載していません。公式サイトの求人検索では、2026年12月26日時点でSE・システムエンジニアの公開求人が34,855件、非公開求人が8,691件でした。iOSアプリ「マイナビ転職エージェント」（ITエージェントの利用者も使うアプリ）のApp Storeの評価は3.6（340件）です。" },
  { q: "マイナビIT AGENTとマイナビ転職エージェントの違いは何ですか？", a: "公式サイトのよくある質問では、どちらも無料の転職支援サービスで、求人情報は共有しているとしています。マイナビ転職ITエージェントにはIT・Webエンジニアの転職に詳しいIT業界専任のアドバイザーがいる点が違いで、どちらから登録しても職種に応じた専任のアドバイザーが担当すると案内しています。" },
  { q: "マイナビIT AGENTは未経験や第二新卒でも使えますか？", a: "使えます。SE・システムエンジニアの公開求人のうち、「第二新卒歓迎」の条件で表示されるのは7,419件、「業界未経験歓迎」は6,574件でした（2026年12月26日時点）。公式サイトもIT業界未経験の人の相談を受け付けています。" },
  { q: "入社決定率84.6%・定着率99.2%はどういう数字ですか？", a: "公式サイトの注記によると、2023年10月1日〜2024年9月30日にマイナビの人材紹介サービスで入社したIT・Webエンジニアの「3か月以内の入社決定率」と「90日の定着率」です。登録者全体のうち何%が転職できたかを示す数字ではない点に注意が必要です。" },
  { q: "マイナビIT AGENTは無料ですか？", a: "公式サイトのよくある質問で、すべての転職支援サービスを無料で利用でき、企業から支払われる紹介手数料で運営していると説明しています。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "マイナビ転職ITエージェント 公式サイト（実績・よくあるご質問）", url: "https://mynavi-agent.jp/it/" },
  { label: "マイナビ転職エージェント SE・システムエンジニアの求人検索", url: "https://mynavi-agent.jp/jobsearch/job1_01/result.php" },
  { label: "マイナビ転職エージェント 第二新卒歓迎のSE求人", url: "https://mynavi-agent.jp/jobsearch/job1_01/fl_0227/result.php" },
  { label: "マイナビ転職エージェント 業界未経験歓迎のSE求人", url: "https://mynavi-agent.jp/jobsearch/job1_01/fl_0237/result.php" },
  { label: "マイナビ転職エージェント Javaの求人検索", url: "https://mynavi-agent.jp/jobsearch/skill_0301007/result.php" },
  { label: "App Store「マイナビ転職エージェント｜エージェントアプリで転職支援」", url: "https://apps.apple.com/jp/app/id1672526773" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "マイナビIT AGENTの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">マイナビIT AGENTの評判は？SE求人34,855件（非公開8,691件）を職種・条件・言語別に集計</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "34,855件", l: "SE・システムエンジニアの公開求人" },
              { v: "8,691件", l: "同 非公開求人（公開と非公開の合計の20.0%）" },
              { v: "7,419件", l: "第二新卒歓迎で表示されるSE求人" },
              { v: "84.6%", l: "IT・Webエンジニアの3か月以内の入社決定率（公式・条件は本文）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">マイナビIT AGENT（正式名称「マイナビ転職ITエージェント」）は、株式会社マイナビが運営する<strong>IT・Webエンジニア向けの転職エージェント</strong>です。求人は<Link href="/review/mynavi/" className={link}>マイナビ転職エージェント</Link>と共有され、IT業界専任のアドバイザーが担当します。公式サイトの求人検索を当サイトで集計すると、SE・システムエンジニアの公開求人は34,855件で、<strong>第二新卒歓迎（7,419件）や業界未経験歓迎（6,574件）の求人も多い</strong>ことが分かりました。</p>
          <p className="text-xs text-text-muted mt-3">公式サイトの求人検索に表示された件数（最終更新日 2026年12月25日の表示）を{CHECKED}に確認し、割合は当サイトで計算しました。出典を確認できない口コミ・評価点は掲載していません。</p>
        </div>

        <h2>マイナビIT AGENTの基本データ</h2>
        <Table
          head={["項目", "内容"]}
          align="ll"
          rows={[
            ["正式名称", "マイナビ転職ITエージェント（ロゴ表記「マイナビ転職 IT AGENT」）"],
            ["運営会社", "株式会社マイナビ"],
            ["対象", "IT・Webエンジニア（未経験の相談も可）"],
            ["利用料金", "無料（企業から支払われる紹介手数料で運営）"],
            ["マイナビ転職エージェントとの関係", "求人情報を共有。どちらから登録しても職種に応じた専任アドバイザーが担当"],
            ["面談", "来社のほか電話・メール・Webツールでの遠隔サポート、夜間・土曜・休日の面談あり（支社により異なる）"],
            ["公表している実績", "IT・Webエンジニアの3か月以内の入社決定率84.6%、転職後90日の定着率99.2%（2023年10月1日〜2024年9月30日にマイナビの人材紹介サービスで入社した人）"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※マイナビ転職ITエージェント公式サイト（{CHECKED}確認）。</p>

        <h2>職種別の求人数と非公開求人の割合</h2>
        <Table
          head={["職種", "公開求人", "非公開求人", "非公開の割合"]}
          align="lrrr"
          rows={JOBS.map(([a, p, h]) => [a, `${n(p)}件`, `${n(h)}件`, `${((h / (p + h)) * 100).toFixed(1)}%`])}
        />
        <p className="text-xs text-text-muted mb-4">※マイナビ転職エージェントの求人検索で職種を指定したときの「条件に合う公開求人数」「非公開求人」の表示（{CHECKED}確認）。非公開の割合は公開と非公開の合計に対する当サイトの計算です。1つの求人が複数の職種に入る場合があるため、職種別の合計は全体と一致しません。</p>
        <p className="mb-10">
          件数が多いのはアプリケーションエンジニア（17,344件）、プログラマー（14,023件）、プロジェクトマネージャー・リーダー（13,289件）です。非公開求人の割合はITコンサルタント（25.2%）と社内SE（24.7%）が高く、ヘルプデスク（13.1%）やサーバーエンジニア（13.6%）は低めでした。
          ITコンサルタントや社内SEを希望する場合は、公開求人だけで判断せず、登録後に非公開求人を含めて紹介を受けると選択肢が広がります。
          なお、当サイトが2026年10月17日に確認したSE・システムエンジニアの公開求人は32,883件で、約2か月で1,972件増えています。
        </p>

        <h2>条件別の求人数（SE・システムエンジニア）</h2>
        <Table
          head={["条件", "公開求人", "SE求人全体に占める割合"]}
          align="lrr"
          rows={COND.map(([a, c]) => [a, `${n(c)}件`, `${((c / SE) * 100).toFixed(1)}%`])}
        />
        <p className="text-xs text-text-muted mb-4">※SE・システムエンジニアの求人検索で条件を1つずつ指定したときの公開求人数（{CHECKED}確認）。年収の条件は、提示年収の上限がその金額に届く求人も含まれる可能性があり、「年収600万円以上が確約される求人の数」とは限りません。</p>
        <p className="mb-10">
          「第二新卒歓迎」は7,419件（21.3%）、「業界未経験歓迎」は6,574件（18.9%）で、経験の浅い人が応募できる求人も一定数あります。一方で「残業月10時間以下」は3,682件（10.6%）、「外資系企業」は999件（2.9%）と少なく、これらを重視する場合は件数が限られます。
        </p>

        <h2>言語・フレームワーク別の求人数</h2>
        <Table head={["言語・フレームワーク", "公開求人"]} align="lr" rows={LANG.map(([a, c]) => [a, `${n(c)}件`])} />
        <p className="text-xs text-text-muted mb-4">※マイナビ転職エージェントの求人検索で言語・フレームワークを指定したときの公開求人数（職種は限定しない、{CHECKED}確認）。</p>
        <p className="mb-10">
          JavaとPythonがそれぞれ7,000件を超え、C#・PHPが続きます。Go言語は125件と少なく、Goを使うWeb系企業の求人を探す場合は、<Link href="/review/levtech/" className={link}>レバテックキャリア</Link>や<Link href="/review/green/" className={link}>Green</Link>などWeb系に強いサービスと併用すると比較しやすくなります。
        </p>

        <h2>使う前に確認したい点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>実績の数字の条件</strong>：入社決定率84.6%は「マイナビの人材紹介サービスで入社した人」のうち3か月以内に入社が決まった割合です。登録者のうち転職できた人の割合ではありません。</li>
          <li><strong>求人の重なり</strong>：マイナビ転職エージェントと求人を共有しているため、両方に登録しても紹介される求人は大きく変わらないと考えられます。</li>
          <li><strong>アプリの評価</strong>：iOSアプリ「マイナビ転職エージェント」のApp Storeの評価は3.6（340件、{CHECKED}時点）です。求人サイト「マイナビ転職」のアプリ（4.3・24,647件）とは別のアプリです。</li>
          <li><strong>スカウト型との違い</strong>：担当者に求人を選んでもらう形式です。自分のペースで企業からの連絡を待ちたい場合は、<Link href="/review/direct-type/" className={link}>Direct type</Link>や<Link href="/review/levtech-direct/" className={link}>レバテックダイレクト</Link>などのスカウト型サービスもあります。</li>
        </ul>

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
          <li><Link href="/review/mynavi/" className={link}>マイナビ転職エージェントの評判</Link></li>
          <li><Link href="/review/direct-type/" className={link}>Direct type（ダイレクトタイプ）の評判</Link></li>
          <li><Link href="/review/levtech/" className={link}>レバテックキャリアの評判</Link></li>
          <li><Link href="/review/" className={link}>転職エージェント・サービスの評判一覧</Link></li>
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
