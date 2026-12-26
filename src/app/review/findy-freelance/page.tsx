import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/findy-freelance/" },
  title: "Findy Freelanceはどんなフリーランスエージェント？公開案件522件の単価・リモート・稼働日数を集計、月100万円以上は214件【2026年12月】",
  description:
    "Findy Freelanceの特徴を確かめるために、公式サイトの公開案件522件を当サイトで全件集計しました。月額単価の上限、リモートの区分、週の稼働日数、職種・言語の内訳と、公式の実績値の条件を解説します。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "Findy Freelanceはどんなフリーランスエージェント？公開案件522件を集計",
    description: "公式サイトの公開案件を全件集計し、単価・リモート・稼働日数の実態と公式の実績値の条件を確認しています。",
  },
};

const CHECKED = "2026年12月27日";
const TOTAL = 522;
const link = "text-teal font-bold hover:underline";

function Table({ head, rows, align }: { head: string[]; rows: ReactNode[][]; align: string }) {
  const c = (i: number) => (align[i] === "r" ? " text-right whitespace-nowrap" : " text-left");
  return (
    <div className="overflow-x-auto mb-4">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-navy text-white">
            {head.map((h, i) => (
              <th key={h} className={`p-3${c(i)}${i === 0 ? " rounded-tl-lg min-w-[8rem]" : ""}${i === head.length - 1 ? " rounded-tr-lg" : ""}`}>{h}</th>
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

const n = (x: number) => x.toLocaleString("ja-JP");
const pct = (x: number) => `${((x / TOTAL) * 100).toFixed(1)}%`;

// 案件検索（全53ページ）に表示された公開案件522件の集計（2026年12月27日取得）
const PRICE: [string, number][] = [
  ["月50万円以上", 494],
  ["月80万円以上", 419],
  ["月100万円以上", 214],
  ["月120万円以上", 89],
  ["月150万円以上", 23],
];
const REMOTE: [string, number][] = [
  ["リモートメイン", 165],
  ["フルリモート", 137],
  ["一部リモート", 123],
  ["出社メイン", 97],
];
const DAYS: [string, number][] = [
  ["週5日のみ", 308],
  ["週4〜5日", 84],
  ["週3〜5日", 51],
  ["下限が週3日以下（週3〜5日を含む）", 130],
  ["下限が週2日以下", 60],
];
const JOBS: [string, number][] = [
  ["フルスタックエンジニア", 84],
  ["プロジェクトマネージャー", 51],
  ["コンサルタント", 39],
  ["バックエンドエンジニア", 37],
  ["AI・LLMエンジニア", 28],
  ["セキュリティエンジニア", 28],
  ["プロダクトマネージャー", 21],
  ["インフラエンジニア", 15],
];
const LANG: [string, number][] = [
  ["TypeScript", 100],
  ["Python", 93],
  ["Go", 35],
  ["Ruby", 29],
  ["Java", 16],
  ["AWS（スキル）", 86],
  ["React（スキル）", 48],
  ["Google Cloud（スキル）", 35],
];

const faq = [
  { q: "Findy Freelanceの評判はどうですか？", a: "当サイトでは、出典を確認できない口コミや評価点は掲載していません。公式サイトの公開案件を集計すると、2026年12月27日時点で522件あり、表示されている月額単価の上限の中央値は96万円、月100万円以上の案件は214件（41.0%）でした。公式サイトは面談満足度93%（2026年1月〜3月の面談アンケートで10段階8以上の割合）としています。" },
  { q: "Findy Freelanceの案件はフルリモートが多いですか？", a: "公開案件522件のリモート区分は、リモートメイン165件、フルリモート137件（26.2%）、一部リモート123件、出社メイン97件でした。公式サイトの「フルリモート84%」は、2026年1月〜3月に成約した案件のうち稼働形態がフルリモートだった割合で、公開中の案件全体の割合とは対象が異なります。" },
  { q: "週2〜3日の案件はありますか？", a: "あります。公開案件のうち、稼働日数の下限が週3日以下の案件は130件（24.9%）、週2日以下は60件（11.5%）でした。一方で、週5日のみの案件が308件（59.0%）と最も多くなっています。" },
  { q: "Findy Freelanceの運営会社はどこですか？", a: "正社員向けの転職サービス「Findy」と同じファインディ株式会社です。公式サイトの説明では、正社員向けのFindyとFindy Freelanceはアカウントやシステムが独立しており、Findy Freelanceでは専任の担当者（ユーザーサクセス）がヒアリングのうえ案件を提案するとしています。" },
  { q: "フリーランスの経験がなくても使えますか？", a: "公式サイトのよくある質問では、独立を検討中の人も利用できる一方、案件への参画には一定の実務経験が必要な場合が多く、紹介できる案件が限られることがあると説明しています。公開案件のうち「未経験歓迎」の条件が付いた案件は1件でした。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "Findy Freelance 公式サイト（面談満足度・フルリモート割合などの注記）", url: "https://freelance.findy-code.io/" },
  { label: "Findy Freelance 案件検索（全53ページ）", url: "https://freelance.findy-code.io/works" },
  { label: "Findy Freelance よくある質問", url: "https://freelance.findy-code.io/faq" },
  { label: "Findy Freelance サービス概要（llms.txt・平均月額単価などの記載）", url: "https://freelance.findy-code.io/llms.txt" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "Findy Freelance" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">Findy Freelanceはどんなフリーランスエージェント？公開案件522件の単価・リモート・稼働日数を集計、月100万円以上は214件</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "522件", l: "公開案件の総数（196社）" },
              { v: "96万円", l: "月額単価の上限の中央値" },
              { v: "26.2%", l: "公開案件のうちフルリモートの割合" },
              { v: "24.9%", l: "稼働の下限が週3日以下の案件の割合" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">Findy Freelanceは、ファインディ株式会社が運営する<strong>ITエンジニア向けのフリーランス案件紹介サービス</strong>です。公式サイトの公開案件522件を当サイトで全件集計すると、月額単価の上限の中央値は96万円で、<strong>月100万円以上の案件が約4割</strong>を占めます。一方で、公開案件のうちフルリモートは約4分の1で、<strong>週5日のみの案件が約6割</strong>です。</p>
          <p className="text-xs text-text-muted mt-3">公式サイトの案件検索（全53ページ）を{CHECKED}に取得し、案件ごとの単価・リモート区分・稼働日数・職種・言語を当サイトで集計しました。出典を確認できない口コミ・評価点は掲載していません。</p>
        </div>

        <h2>Findy Freelanceの基本データ</h2>
        <Table
          head={["項目", "内容"]}
          align="ll"
          rows={[
            ["運営会社", "ファインディ株式会社（正社員向け転職サービス「Findy」と同じ会社）"],
            ["対象", "フリーランス・業務委託を希望するITエンジニア、PdM・PMO・デザイナーなど"],
            ["提案の方法", "専任の担当者（ユーザーサクセス）がヒアリングのうえ案件を提案・条件交渉"],
            ["公式の実績値", "面談満足度93%、フルリモート84%（成約ベース）、稼働エンジニアの平均月額単価102.3万円"],
            ["報酬の支払い", "日本の銀行口座宛てのみ（海外在住はフルリモート案件で相談可）"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※Findy Freelance 公式サイト・よくある質問・サービス概要（{CHECKED}確認）。面談満足度は2026年1月〜3月の面談アンケートで10段階評価8以上の割合、フルリモート84%は2026年1月〜3月に成約した案件の割合、平均月額単価は2026年6月〜9月に稼働を始めた利用者の平均です。</p>

        <h2>月額単価の上限の分布</h2>
        <Table head={["月額単価の上限", "案件数", "公開案件に占める割合"]} align="lrr" rows={PRICE.map(([a, c]) => [a, `${n(c)}件`, pct(c)])} />
        <p className="text-xs text-text-muted mb-4">※各案件に表示された月額単価の上限（「〜○円/月」）で数えています。実際の契約単価は経験・稼働日数・交渉で決まるため、上限の金額で契約できるとは限りません。</p>
        <p className="mb-10">
          522件の月額単価の上限の中央値は96万円、時給の上限の中央値は6,000円でした。月100万円以上は214件（41.0%）、月150万円以上は23件（4.4%）で、最も高い案件は月240万円です。
          月50万円未満の28件のうち25件は、稼働の上限が週3日以下の案件です。公式サイトの「平均月額単価102.3万円」は稼働を始めた利用者の平均で、公開案件の上限額の中央値（96万円）とは対象が異なりますが、水準はおおむね近い値です。
        </p>

        <h2>リモートの区分と稼働日数</h2>
        <Table head={["リモートの区分", "案件数", "割合"]} align="lrr" rows={REMOTE.map(([a, c]) => [a, `${n(c)}件`, pct(c)])} />
        <Table head={["週の稼働日数", "案件数", "割合"]} align="lrr" rows={DAYS.map(([a, c]) => [a, `${n(c)}件`, pct(c)])} />
        <p className="text-xs text-text-muted mb-4">※各案件の「リモート頻度」「稼働日数」の表示で数えています。下の2行は上の行と重なります。</p>
        <p className="mb-10">
          公開案件ではフルリモートが137件（26.2%）、リモートメインを合わせると302件（57.9%）です。公式サイトの「フルリモート84%」は成約した案件の割合のため、フルリモートの案件から先に決まっている可能性があります。出社を含む案件も約4割あるため、在宅を条件にする場合は応募前に区分を確認してください。
          稼働日数は週5日のみが308件（59.0%）で最も多く、下限が週3日以下の案件は130件（24.9%）です。副業として週1〜2日で参画したい場合は、選べる案件が全体の1割ほどに限られます。
        </p>

        <h2>職種・言語の内訳</h2>
        <Table head={["職種（上位8）", "案件数", "割合"]} align="lrr" rows={JOBS.map(([a, c]) => [a, `${n(c)}件`, pct(c)])} />
        <Table head={["言語・スキル（上位）", "案件数", "割合"]} align="lrr" rows={LANG.map(([a, c]) => [a, `${n(c)}件`, pct(c)])} />
        <p className="text-xs text-text-muted mb-4">※案件に登録された職種・開発言語・開発スキルで数えています。言語やスキルが登録されていない案件もあるため、合計は522件と一致しません。</p>
        <p className="mb-10">
          職種ではフルスタックエンジニア（84件）が最も多く、プロジェクトマネージャー（51件）やコンサルタント（39件）など開発以外の案件も一定数あります。言語はTypeScript（100件）とPython（93件）が突出しています。
          案件名に「AI」「LLM」「生成AI」などを含む案件は173件（33.1%）で、生成AIの導入や開発の案件が3件に1件の割合です。条件では「急募案件」が196件、「面談1回」が92件付いていました。
        </p>

        <h2>使う前に確認したい点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>実務経験が前提</strong>：「未経験歓迎」の案件は522件中1件でした。プロフィールの内容によっては応募ボタンが表示されないことがあると、よくある質問に書かれています。</li>
          <li><strong>公式の実績値の対象</strong>：フルリモート84%は成約ベース、平均月額単価102.3万円は稼働を始めた利用者の平均です。公開案件の割合とは分けて読む必要があります。</li>
          <li><strong>案件数の規模</strong>：公開案件は522件です。案件の数を重視する場合は、<Link href="/review/levtech-freelance/" className={link}>レバテックフリーランス</Link>などの大手と併用し、比較の考え方は<Link href="/knowledge/freelance-agent/" className={link}>フリーランスエージェントの比較</Link>をご覧ください。</li>
          <li><strong>報酬の受け取り</strong>：報酬の振込先は日本の銀行口座のみです。一人法人の代表として法人名義で参画することはできます。</li>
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
          <li><Link href="/knowledge/freelance-agent/" className={link}>フリーランスエージェントの比較</Link></li>
          <li><Link href="/review/levtech-freelance/" className={link}>レバテックフリーランスの評判</Link></li>
          <li><Link href="/review/midworks/" className={link}>Midworksの評判</Link></li>
          <li><Link href="/review/pe-bank/" className={link}>PE-BANKの評判</Link></li>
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
