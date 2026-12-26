import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/liiga/" },
  title: "Liiga（現・外資就活ネクスト）の評判は？運営会社の決算資料で累積スカウト1,166万件・マッチング17.2万件を確認【2026年12月】",
  description:
    "Liiga（リーガ）は2025年度に「外資就活ネクスト」へ名称を変更した若手ハイクラス向けの転職サービスです。運営会社ハウテレビジョンの決算説明資料・有価証券報告書から、スカウト数とマッチング数の推移、会員の職種構成、転職決定者の平均年収921万円などを確認し、1マッチングあたりのスカウト数を当サイトで計算しました。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "Liiga（現・外資就活ネクスト）の評判は？決算資料のスカウト数・マッチング数で確認",
    description: "運営会社の決算説明資料と有価証券報告書から、外資就活ネクスト（旧Liiga）の実績と仕組みを確認しています。",
  },
};

const CHECKED = "2026年12月26日";
const link = "text-teal font-bold hover:underline";

function Table({ head, rows, align }: { head: string[]; rows: ReactNode[][]; align: string }) {
  const c = (i: number) => (align[i] === "r" ? " text-right whitespace-nowrap" : " text-left");
  return (
    <div className="overflow-x-auto mb-4">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-navy text-white">
            {head.map((h, i) => (
              <th key={h} className={`p-3${c(i)}${i === 0 ? " rounded-tl-lg min-w-[7rem]" : ""}${i === head.length - 1 ? " rounded-tr-lg" : ""}`}>{h}</th>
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

// ハウテレビジョン「2027年1月期 第3四半期 決算説明資料」p.11 中途サービスの累積値：[時点, 累積スカウト数, 累積マッチング数]
const KPI: [string, number, number][] = [
  ["2017年1月末", 7861, 1802],
  ["2018年1月末", 35940, 5298],
  ["2019年1月末", 93544, 11447],
  ["2020年1月末", 203749, 20002],
  ["2021年1月末", 330454, 32054],
  ["2022年1月末", 770690, 48728],
  ["2023年1月末", 1341789, 65698],
  ["2024年1月末", 3009948, 92180],
  ["2025年1月末", 4695262, 118629],
  ["2026年1月末", 7660577, 142633],
  ["2026年10月末", 11665893, 171922],
];
const PERIOD: Record<string, string> = {
  "2018年1月末": "2017年2月〜2018年1月",
  "2019年1月末": "2018年2月〜2019年1月",
  "2020年1月末": "2019年2月〜2020年1月",
  "2021年1月末": "2020年2月〜2021年1月",
  "2022年1月末": "2021年2月〜2022年1月",
  "2023年1月末": "2022年2月〜2023年1月",
  "2024年1月末": "2023年2月〜2024年1月",
  "2025年1月末": "2024年2月〜2025年1月",
  "2026年1月末": "2025年2月〜2026年1月",
  "2026年10月末": "2026年2月〜10月（9か月）",
};
const YEARLY = KPI.slice(1).map(([k, s, m], i) => {
  const ds = s - KPI[i][1];
  const dm = m - KPI[i][2];
  return [PERIOD[k], ds, dm, (ds / dm).toFixed(1)] as [string, number, number, string];
});

// 同資料 p.28 中途サービス会員の職種別分布（2026年7月末時点）
const JOBS: [string, string][] = [
  ["コンサルタント", "29%"],
  ["営業・事業開発プロフェッショナル", "25%"],
  ["金融プロフェッショナル", "13%"],
  ["ITエンジニア・データサイエンティスト", "12%"],
  ["経営企画・管理・人事", "11%"],
  ["マーケティング", "4%"],
  ["その他", "6%"],
];

// 外資就活ネクスト トップページ「おすすめのエージェント会社」の表示（口コミスコア・件数）
const AGENTS: [string, string, number][] = [
  ["フォルトナ", "4.10", 1035],
  ["リメディ", "4.30", 676],
  ["bloom", "4.10", 442],
  ["ムービン・ストラテジック・キャリア", "3.70", 295],
  ["プロフェッショナルエージェンツ", "3.70", 166],
  ["アクシスコンサルティング", "3.40", 160],
  ["トラフォールパートナーズ", "4.50", 110],
  ["ANDONE", "5.00", 78],
  ["タイグロンパートナーズ", "3.50", 39],
  ["ルーツ・アンド・カンパニー", "4.60", 19],
];

const n = (x: number) => x.toLocaleString("ja-JP");

const faq = [
  { q: "Liigaと外資就活ネクストは同じサービスですか？", a: "同じサービスです。運営会社ハウテレビジョンの有価証券報告書（第16期：2025年2月〜2026年1月）に、中途採用プラットフォーム「Liiga」を「外資就活ネクスト」にリブランドしたと記載されています。公式サイトのよくある質問でも、Liigaのアカウントがそのまま使えるかについて案内しています。" },
  { q: "外資就活ネクスト（旧Liiga）の評判はどうですか？", a: "当サイトでは、出典を確認できない口コミや評価点は掲載していません。運営会社が公表している数字では、2026年10月末までの累積スカウト数は11,665,893件、累積マッチング数は171,922件です。iOSアプリ「外資就活ネクスト」のApp Storeの評価は4.2（71件、2026年12月26日時点）でした。" },
  { q: "外資就活ネクストはどんな人向けですか？", a: "運営会社の決算説明資料では、会員の職種はコンサルタント29%、営業・事業開発25%、金融13%、ITエンジニア・データサイエンティスト12%です。公式サイトは「会員の9割弱が20代、30代」「転職先の8割以上がコンサルタント、金融業界」と説明しています。コンサル・金融を目指す、またはすでにその業界にいる若手向けのサービスです。" },
  { q: "外資就活ネクストは無料で使えますか？", a: "会員登録は無料です。有価証券報告書によると、収益は採用企業のシステム利用料・成功報酬と、サービスを使う転職エージェントからの成功報酬で成り立っています。有料のイベントや商品を申し込む場合は、特定商取引法に基づく表示のとおりクレジットカードで支払います。" },
  { q: "スカウトが多く届くと内定に近いのですか？", a: "そうとは限りません。決算説明資料の累積値から当サイトで計算すると、2026年2月〜10月はスカウト約137件に対してマッチング（スカウト承諾と自己応募の合計）は1件でした。エージェントからのスカウトも含まれるため、件数より内容（求人名・年収・送り主）を見て選ぶことをおすすめします。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "外資就活ネクスト 公式サイト", url: "https://liiga.me/" },
  { label: "外資就活ネクストとは（Liigaからの名称変更・3つの強み）", url: "https://liiga.me/about" },
  { label: "外資就活ネクスト 転職エージェント一覧", url: "https://liiga.me/agents" },
  { label: "外資就活ネクスト 特定商取引法に基づく表示", url: "https://liiga.me/e_commerce" },
  { label: "株式会社ハウテレビジョン 2027年1月期 第3四半期 決算説明資料（2026年12月9日）", url: "https://howtelevision.co.jp/api/media/20261209_tdnet_002.pdf" },
  { label: "株式会社ハウテレビジョン 有価証券報告書 第16期（2025年2月1日〜2026年1月31日）", url: "https://howtelevision.co.jp/api/media/20260428_edinet_001.pdf" },
  { label: "株式会社ハウテレビジョン「外資就活ネクスト BEST AGENT AWARD」受賞者発表（2026年6月8日）", url: "https://howtelevision.co.jp/api/media/20260608_tdnet_001.pdf" },
  { label: "株式会社ハウテレビジョン 外資就活ネクスト 企業口コミ機能の提供開始（2026年8月28日）", url: "https://howtelevision.co.jp/api/media/20260828_tdnet_001.pdf" },
  { label: "株式会社ハウテレビジョン 職業紹介に関する事項（許可番号）", url: "https://howtelevision.co.jp/agent/" },
  { label: "App Store「転職アプリ-外資就活ネクスト/ハイクラス転職エージェント」", url: "https://apps.apple.com/jp/app/id6749070764" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "Liiga（外資就活ネクスト）の評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">Liiga（現・外資就活ネクスト）の評判は？運営会社の決算資料で累積スカウト1,166万件・マッチング17.2万件を確認</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "11,665,893件", l: "累積スカウト数（2026年10月末）" },
              { v: "171,922件", l: "累積マッチング数（2026年10月末）" },
              { v: "921万円", l: "転職決定者の平均年収（2025年2月〜2026年1月入社）" },
              { v: "29.9歳", l: "転職決定者の平均年齢（同上）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">Liiga（リーガ）は、東証スタンダード上場の株式会社ハウテレビジョンが運営する若手ハイクラス向けの転職サービスで、2025年度に<strong>「外資就活ネクスト」へ名称を変更</strong>しました。企業や転職エージェントからスカウトが届く仕組みと、エージェントの口コミ評価が特徴です。運営会社の決算説明資料では、会員の職種はコンサルタント29%・営業/事業開発25%・金融13%で、<strong>コンサル・金融志向の20〜30代</strong>が中心のサービスです。</p>
          <p className="text-xs text-text-muted mt-3">運営会社の決算説明資料・有価証券報告書・プレスリリースと公式サイトを{CHECKED}に確認し、年ごとの増加数は当サイトで計算しました。出典を確認できない口コミ・評価点は掲載していません。</p>
        </div>

        <h2>外資就活ネクスト（旧Liiga）の基本データ</h2>
        <Table
          head={["項目", "内容"]}
          align="ll"
          rows={[
            ["運営会社", "株式会社ハウテレビジョン（東京都港区・証券コード7064・東証スタンダード）"],
            ["有料職業紹介の許可番号", "13-ユ-308977（取扱職種の範囲：国内全職種 年収400万円以上の求人）"],
            ["サービス名の変遷", "Liiga → 外資就活ネクスト（有価証券報告書 第16期に「リブランド」と記載）"],
            ["主な機能", "企業・エージェントからのスカウト、求人検索（ジョブサーチ）、エージェントの口コミ評価、企業口コミ（2026年8月20日開始）、コラム"],
            ["会員の年齢層", "「会員の9割弱が20代、30代」（公式サイト）"],
            ["会員の年収", "「会員の6割が年収600万円以上」（決算説明資料）"],
            ["転職先", "コンサルティングファーム・金融・商社が約7割（2025年2月〜2026年1月入社の採用決定者）"],
            ["中途サービスの売上高", "3億4,880万円（2025年2月〜2026年1月、前期比118.2%）"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※ハウテレビジョン 有価証券報告書 第16期、2027年1月期 第3四半期 決算説明資料、プレスリリース（2026年6月8日・8月28日）、職業紹介に関する事項、外資就活ネクスト公式サイト（{CHECKED}確認）。</p>

        <h2>スカウト数とマッチング数の推移</h2>
        <p className="mb-4">運営会社は、中途サービスの累積スカウト数と累積マッチング数を決算説明資料で公表しています。年ごとの増加数を当サイトで計算すると、次のとおりです。</p>
        <Table
          head={["期間", "スカウト数（増加分）", "マッチング数（増加分）", "1マッチングあたりのスカウト数"]}
          align="lrrr"
          rows={YEARLY.map(([p, s, m, r]) => [p, `${n(s)}件`, `${n(m)}件`, `${r}件`])}
        />
        <p className="text-xs text-text-muted mb-4">※ハウテレビジョン「2027年1月期 第3四半期 決算説明資料」p.11の累積値の差分を当サイトで計算。スカウト数は企業と転職エージェントから会員に送られた件数、マッチング数はスカウトの承諾回数と会員の自己応募回数の合計です（同資料の定義）。</p>
        <p className="mb-10">
          マッチング数は2024年1月期以降、年2.4万〜2.6万件で推移し、2026年は2月〜10月の9か月で29,289件と増えています。一方でスカウト数の伸びはそれ以上に大きく、1マッチングあたりのスカウト数は2018年1月期の8.0件から、2026年2月〜10月は136.8件になりました。
          届くスカウトの数が多いぶん、1通ごとの重みは小さくなっていると読めます。スカウトの件数より、求人名・提示年収・送り主（企業か、どのエージェントか）を見て返信先を選ぶのが現実的です。
        </p>

        <h2>会員の職種構成</h2>
        <Table head={["職種", "割合"]} align="lr" rows={JOBS.map(([a, b]) => [a, b])} />
        <p className="text-xs text-text-muted mb-4">※ハウテレビジョン「2027年1月期 第3四半期 決算説明資料」p.28（2026年7月末時点・同社の職種分類）。</p>
        <p className="mb-10">
          コンサルタントと金融プロフェッショナルで4割強を占めます。新卒向けの<Link href="/review/gaishishukatsu/" className={link}>外資就活ドットコム</Link>の会員を内定者向けコンテンツなどで外資就活ネクストに誘導しており、有価証券報告書には「登録会員の多くが『外資就活ドットコム』の登録会員出身者」と書かれています。新卒で外資就活ドットコムを使った人には、操作や情報の傾向がなじみやすいサービスです。
        </p>

        <h2>エージェントの口コミ評価（サイト上の表示）</h2>
        <p className="mb-4">外資就活ネクストの特徴は、サービス上で転職エージェントを口コミで比べられることです。運営会社は、2016年2月のサービス開始から集めたエージェントの口コミが1万件以上あると発表しています。{CHECKED}にトップページの「おすすめのエージェント会社」に表示されていた10社は次のとおりです。</p>
        <Table
          head={["エージェント会社", "口コミスコア", "口コミ件数"]}
          align="lrr"
          rows={[...AGENTS].sort((a, b) => b[2] - a[2]).map(([a, s, c]) => [a, s, `${n(c)}件`])}
        />
        <p className="text-xs text-text-muted mb-4">※外資就活ネクスト トップページの表示（{CHECKED}確認）。口コミ件数の多い順に当サイトで並べ替えています。スコアは外資就活ネクストの利用者による評価で、当サイトが内容を確かめたものではありません。</p>
        <p className="mb-10">
          表示された10社の口コミ件数は19件〜1,035件と大きく開いています。件数の少ないエージェントのスコアは、少数の評価で上下しやすい点に注意が必要です。
          なお、2026年の「BEST AGENT AWARD」では、フォルトナ（コンサル部門・第二新卒部門・企業部門）、XG Partners（金融商社部門）、トラフォールパートナーズ（ハイクラス部門）、リメディ（口コミ部門）の担当者・企業が受賞しています。当サイトでは<Link href="/review/fortna/" className={link}>フォルトナ</Link>と<Link href="/review/remedy/" className={link}>リメディ</Link>も解説しています。
        </p>

        <h2>使う前に確認したい点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>コンサル・金融以外の求人は多くない</strong>：会員と転職先の構成から、メーカーの技術職や事務職などの転職には向きません。総合型の<Link href="/review/recruit-agent/" className={link}>リクルートエージェント</Link>や<Link href="/review/doda/" className={link}>doda</Link>と併用する方法があります。</li>
          <li><strong>平均年収921万円は転職決定者の実績</strong>：2025年2月〜2026年1月に入社した採用決定者の平均で、登録者全体の年収ではありません。公式サイトの「転職後の平均年収 20代756万円・30代1,090万円・40代1,300万円」も、2025〜2026年の同社の転職決定実績から算出した値です。</li>
          <li><strong>エージェント経由の転職が中心</strong>：スカウトの送り主の多くは転職エージェントです。実際の支援はそれぞれのエージェントが行うため、担当者の口コミ件数や得意領域を確認してから面談を受けると、ミスマッチを減らせます。</li>
          <li><strong>アプリの評価</strong>：iOSアプリ「外資就活ネクスト」のApp Storeの評価は4.2（71件、{CHECKED}時点）です。件数が少ないため、目安として見るのが適切です。</li>
        </ul>

        <h2>ほかのハイクラス向けサービスとの違い</h2>
        <p className="mb-10">
          若手のハイクラス層を対象にしたサービスには、<Link href="/review/assign/" className={link}>ASSIGN</Link>や<Link href="/review/ambi/" className={link}>AMBI</Link>、年代を問わない<Link href="/review/bizreach/" className={link}>ビズリーチ</Link>があります。
          外資就活ネクストは、会員の4割強がコンサルタントと金融プロフェッショナルで、エージェントを口コミで比べられる点が特徴です。コンサル・金融への転職やポストコンサルの転職を考えている人に向いています。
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
          <li><Link href="/review/gaishishukatsu/" className={link}>外資就活ドットコムの評判（同じ運営会社の新卒向けサービス）</Link></li>
          <li><Link href="/review/fortna/" className={link}>フォルトナの評判</Link></li>
          <li><Link href="/review/remedy/" className={link}>リメディの評判</Link></li>
          <li><Link href="/review/assign/" className={link}>ASSIGNの評判</Link></li>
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
